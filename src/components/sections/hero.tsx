"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { staggerContainer, letterAnimation } from "@/lib/animations";
import { MagneticButton } from "@/components/ui/magnetic-button";

const HeroScene = dynamic(
  () => import("@/components/three/hero-scene").then((mod) => ({ default: mod.HeroScene })),
  { ssr: false }
);

const TITLE_WORDS = ["Mohammad", "Sufiyan", "Full Stack", "Developer"];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden px-0 py-24 sm:py-28"
    >
      {/* Three.js Background */}
      <HeroScene />

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />

      {/* Subtle Premium Orbs */}
      <div className="absolute top-1/4 left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px] pointer-events-none mix-blend-screen sm:left-1/4 sm:h-[600px] sm:w-[600px] sm:translate-x-0 sm:blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/2 h-[20rem] w-[20rem] translate-x-1/2 rounded-full bg-accent/5 blur-[90px] pointer-events-none mix-blend-screen sm:right-1/4 sm:h-[500px] sm:w-[500px] sm:translate-x-0 sm:blur-[100px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 flex flex-col items-center text-center">
        {/* Pre-title Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          className="mb-6 md:mb-10 inline-flex max-w-full items-center gap-3 whitespace-nowrap rounded-full border border-primary/20 bg-background/30 backdrop-blur-md px-4 sm:px-5 py-2 text-[10px] sm:text-[11px] md:text-xs font-medium text-primary/80 uppercase tracking-[0.16em] sm:tracking-[0.2em] shadow-2xl shadow-primary/10"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          Open for Opportunities
        </motion.div>

        {/* Animated Title */}
        <motion.h1
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-6xl text-[clamp(2.65rem,13vw,8.5rem)] font-bold tracking-tighter leading-[1.03] sm:leading-[1.05]"
        >
          {TITLE_WORDS.map((word, i) => (
            <motion.span
              key={i}
              variants={letterAnimation}
              className={`inline-block mr-2 sm:mr-3 md:mr-6 ${
                i === 0 || i === 3 ? "gradient-text" : "text-foreground"
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="mx-auto mt-7 md:mt-12 max-w-2xl"
        >
            <p className="text-base md:text-xl text-muted-foreground/90 font-light leading-relaxed text-balance">
            Building modern full-stack applications with scalable architecture and premium user experiences.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 1, ease: [0.76, 0, 0.24, 1] }}
          className="mt-10 md:mt-16 flex w-full flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <MagneticButton intensity={0.4} className="w-full max-w-[17rem] sm:w-auto">
            <a
              href="#projects"
              className="group relative inline-flex w-full max-w-[17rem] items-center justify-center gap-3 overflow-hidden rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_8px_rgba(255,255,255,0.15)]"
            >
              <span className="relative z-10">View My Work</span>
              <ArrowRight
                size={16}
                className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 transition-opacity duration-500 group-hover:opacity-10" />
            </a>
          </MagneticButton>

          <MagneticButton intensity={0.2} className="w-full max-w-[17rem] sm:w-auto">
            <a
              href="/Mohammad_Sufiyan_Atlan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full max-w-[17rem] items-center justify-center gap-3 rounded-full border border-border/50 bg-background/30 backdrop-blur-sm px-8 py-4 text-sm font-medium text-foreground/80 transition-all duration-500 hover:bg-foreground/5 hover:text-foreground hover:border-border hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
            >
              <Download size={16} />
              Download Resume
            </a>
          </MagneticButton>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 1.1, ease: [0.76, 0, 0.24, 1] }}
          className="mt-8 flex items-center justify-center gap-5"
        >
          <MagneticButton intensity={0.2}>
            <a
              href="https://github.com/mohammadsufiyan1808"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-border/40 bg-background/30 backdrop-blur-sm text-muted-foreground transition-all duration-500 hover:border-foreground/50 hover:bg-foreground/5 hover:text-foreground hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
              aria-label="GitHub Profile"
            >
              <FaGithub size={20} className="transition-transform duration-500 group-hover:scale-110" />
            </a>
          </MagneticButton>
          <MagneticButton intensity={0.2}>
            <a
              href="https://www.linkedin.com/in/mohammad-sufiyan-4b15b4322"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-border/40 bg-background/30 backdrop-blur-sm text-muted-foreground transition-all duration-500 hover:border-primary/50 hover:bg-primary/5 hover:text-primary hover:shadow-[0_0_20px_rgba(124,108,246,0.15)]"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={20} className="transition-transform duration-500 group-hover:scale-110" />
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, filter: "blur(5px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ delay: 2, duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden min-[380px]:flex flex-col items-center gap-3"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-muted-foreground/40">
          Scroll
        </span>
        <div className="relative h-12 w-5 rounded-full border border-muted-foreground/10 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-primary/40"
          />
        </div>
      </motion.div>
    </section>
  );
}
