"use client";

import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { MessageCircle, Pen, Globe } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

const SOCIAL_ICON_MAP: Record<string, LucideIcon | IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: MessageCircle,
  code2: Pen,
  terminal: Pen,
};

export function Footer() {
  return (
    <footer className="relative border-t border-border/10 bg-background/50 backdrop-blur-3xl">
      {/* Gradient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-primary/50 to-transparent blur-sm" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/3 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 py-14 md:py-20 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl md:text-2xl font-bold tracking-tighter">
              <span className="gradient-text">Mohammad</span>
              <span className="text-foreground/90 font-light"> Sufiyan</span>
            </a>
            <p className="mt-3 text-sm font-light tracking-wide text-muted-foreground/60 text-pretty">
              Crafting digital experiences with precision & passion.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-5 sm:gap-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-muted-foreground/50 transition-colors duration-300 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((link) => {
              const Icon = SOCIAL_ICON_MAP[link.icon] || Globe;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/50 border border-border/20 text-muted-foreground/50 transition-all duration-300 hover:bg-primary/10 hover:border-primary/30 hover:text-primary hover:-translate-y-1"
                  aria-label={link.label}
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 sm:mt-16 border-t border-border/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground/40">
            &copy; {new Date().getFullYear()} Mohammad Sufiyan. All rights reserved.
          </p>
          <p className="text-[11px] font-medium tracking-widest text-muted-foreground/40 text-center md:text-right">
            Built with Next.js, Three.js & lots of ☕
          </p>
        </div>
      </div>
    </footer>
  );
}
