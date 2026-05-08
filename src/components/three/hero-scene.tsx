"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function seededValue(index: number, salt: number) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function hasWebGL() {
  if (typeof document === "undefined") {
    return false;
  }

  const canvas = document.createElement("canvas");
  return Boolean(
    canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")
  );
}

function ParticleField() {
  const meshRef = useRef<THREE.Points>(null);
  const { size } = useThree();
  const compact = size.width < 640;
  const count = compact ? 100 : 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (seededValue(i, 1) - 0.5) * 25;
      pos[i * 3 + 1] = (seededValue(i, 2) - 0.5) * 25;
      pos[i * 3 + 2] = (seededValue(i, 3) - 0.5) * 25;
    }
    return pos;
  }, [count]);

  const sizes = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      s[i] = seededValue(i, 4) * 1.5 + 0.5;
    }
    return s;
  }, [count]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.015;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.005;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#ffffff"
        transparent
        opacity={0.3}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const compact = size.width < 640;

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={compact ? 0.78 : 1}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh position={compact ? [2.2, 0.4, -3.5] : [3, 0, -3]}>
          <torusGeometry args={[1.5, 0.015, compact ? 8 : 12, compact ? 48 : 64]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#a78bfa"
            emissiveIntensity={0.4}
            transparent
            opacity={0.3}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
        <mesh position={compact ? [-2.1, 1.2, -5] : [-3.5, 1.5, -5]}>
          <icosahedronGeometry args={[1.2, compact ? 0 : 1]} />
          <meshStandardMaterial
            color="#7c6cf6"
            emissive="#7c6cf6"
            emissiveIntensity={0.2}
            transparent
            opacity={0.1}
            wireframe
          />
        </mesh>
      </Float>
      
      {/* Central subtle glow sphere */}
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
         <mesh position={[0, 0, -8]}>
          <sphereGeometry args={[3, compact ? 12 : 24, compact ? 12 : 24]} />
          <meshBasicMaterial 
            color="#5b21b6" 
            transparent 
            opacity={0.03} 
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </Float>
    </group>
  );
}

function ResponsiveCamera() {
  const { size } = useThree();
  const compact = size.width < 640;

  return (
    <PerspectiveCamera
      makeDefault
      position={[0, 0, compact ? 7.5 : 6]}
      fov={compact ? 68 : 60}
    />
  );
}

function ResponsiveStars() {
  const { size } = useThree();
  const compact = size.width < 640;

  return (
    <Stars
      radius={60}
      depth={50}
      count={compact ? 200 : 400}
      factor={3}
      fade
      speed={0.3}
    />
  );
}

export function HeroScene() {
  const [webGLReady] = useState(hasWebGL);
  const dpr: [number, number] = [1, 1];

  return (
    <div className="absolute inset-0 -z-10 bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,oklch(0.2_0.05_270_/_0.32),transparent_58%)]" />
      {webGLReady && (
        <Canvas
          dpr={dpr}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
          }}
          frameloop="always"
          performance={{ min: 0.5 }}
          style={{ background: "transparent" }}
        >
          <ResponsiveCamera />
          <ambientLight intensity={0.2} />
          <pointLight position={[5, 5, 5]} intensity={0.6} color="#a78bfa" />
          <pointLight position={[-5, -5, 3]} intensity={0.4} color="#7c6cf6" />
          <spotLight position={[0, 10, 0]} intensity={0.3} color="#ffffff" penumbra={1} />

          <ParticleField />
          <FloatingGeometry />
          <ResponsiveStars />
          <fog attach="fog" args={["#05050a", 5, 15]} />
        </Canvas>
      )}
    </div>
  );
}
