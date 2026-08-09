"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0, filter: "blur(10px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 border-b ${
          scrolled
            ? "bg-background/40 backdrop-blur-xl border-border/20 shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#"
            className="relative z-10 text-xl md:text-2xl font-bold tracking-tighter text-foreground transition-transform duration-500 hover:scale-[1.02]"
          >
            <span className="gradient-text">Mohammad</span>
            <span className="text-foreground/90 font-light"> Sufiyan</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1 bg-background/20 backdrop-blur-md border border-border/10 rounded-full px-2 xl:px-3 py-1.5 shadow-inner">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08, ease: [0.76, 0, 0.24, 1] }}
                className="relative px-3 xl:px-5 py-2 text-[11px] xl:text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground transition-colors duration-300 hover:text-foreground group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-primary transition-all duration-500 group-hover:w-1/2 opacity-0 group-hover:opacity-100 shadow-[0_0_10px_rgba(124,108,246,0.5)]" />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <motion.a
              href="/Mohammad_Sufiyan_Atlan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, ease: [0.76, 0, 0.24, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-border/30 bg-background/30 backdrop-blur-sm px-4 xl:px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-all duration-500 hover:bg-foreground/5 hover:border-border hover:scale-[1.02] shadow-[0_0_20px_rgba(255,255,255,0.02)] whitespace-nowrap"
            >
              Resume
            </motion.a>
            <motion.a
              href="#contact"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-border/30 bg-foreground px-5 xl:px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-background transition-all duration-500 hover:bg-primary hover:text-primary-foreground hover:scale-[1.02] shadow-[0_0_20px_rgba(255,255,255,0.05)] whitespace-nowrap"
            >
              Let&apos;s Talk
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 lg:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-background/95 lg:hidden overflow-y-auto"
          >
            <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-24 sm:gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1, ease: [0.76, 0, 0.24, 1] }}
                  className="text-3xl sm:text-4xl font-light tracking-tight text-foreground/80 transition-colors hover:text-foreground"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-4 sm:mt-8 flex flex-col items-center gap-4 w-full">
                <motion.a
                  href="/Mohammad_Sufiyan_Atlan.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: NAV_LINKS.length * 0.1, ease: [0.76, 0, 0.24, 1] }}
                  className="rounded-full border border-border/50 bg-background/30 backdrop-blur-sm px-8 sm:px-10 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-foreground transition-all duration-300 hover:bg-foreground/5 w-full max-w-[200px] text-center"
                >
                  Resume
                </motion.a>
                <motion.a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: NAV_LINKS.length * 0.1 + 0.1, ease: [0.76, 0, 0.24, 1] }}
                  className="rounded-full bg-foreground px-8 sm:px-10 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-background w-full max-w-[200px] text-center"
                >
                  Let&apos;s Talk
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
