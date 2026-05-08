"use client";

import { useEffect, useState, RefObject } from "react";

export function useInView(
  ref: RefObject<HTMLElement | null>,
  options?: IntersectionObserverInit
) {
  const [isInView, setIsInView] = useState(false);
  const threshold = options?.threshold ?? 0.1;
  const root = options?.root ?? null;
  const rootMargin = options?.rootMargin ?? "0px";

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, { threshold, root, rootMargin });

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold, root, rootMargin]);

  return isInView;
}

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setPosition((current) =>
        current.x === e.clientX && current.y === e.clientY
          ? current
          : { x: e.clientX, y: e.clientY }
      );
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return position;
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const handler = () => {
      cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress = docHeight > 0 ? scrollY / docHeight : 0;

        setProgress((current) => (current === nextProgress ? current : nextProgress));
      });
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handler);
    };
  }, []);

  return progress;
}
