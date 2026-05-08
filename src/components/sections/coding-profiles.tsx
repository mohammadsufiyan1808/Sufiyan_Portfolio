"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { SiLeetcode, SiCodechef, SiCodeforces } from "react-icons/si";
import { ExternalLink } from "lucide-react";

const CODING_PROFILES = [
  {
    name: "LeetCode",
    username: "mohammad_sufiyan_as",
    url: "https://leetcode.com/u/mohammad_sufiyan_as/",
    icon: SiLeetcode,
    color: "group-hover:text-[#FFA116]",
    borderColor: "group-hover:border-[#FFA116]/50",
    shadowColor: "hover:shadow-[0_0_30px_rgba(255,161,22,0.15)]",
  },
  {
    name: "CodeChef",
    username: "sufiyan_2005",
    url: "https://www.codechef.com/users/sufiyan_2005",
    icon: SiCodechef,
    color: "group-hover:text-[#5B4638]",
    borderColor: "group-hover:border-[#5B4638]/50",
    shadowColor: "hover:shadow-[0_0_30px_rgba(91,70,56,0.15)]",
  },
  {
    name: "Codeforces",
    username: "sufiyan_1808",
    url: "https://codeforces.com/profile/sufiyan_1808",
    icon: SiCodeforces,
    color: "group-hover:text-[#1F8ACB]",
    borderColor: "group-hover:border-[#1F8ACB]/50",
    shadowColor: "hover:shadow-[0_0_30px_rgba(31,138,203,0.15)]",
  },
];

export function CodingProfilesSection() {
  return (
    <SectionWrapper id="coding-profiles" className="pt-0">
      <SectionHeading
        label="Competitive Programming"
        title="Coding Profiles"
        description="Check out my problem-solving track record across various competitive programming platforms."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto"
      >
        {CODING_PROFILES.map((profile, i) => (
          <motion.a
            key={i}
            variants={fadeInUp}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative flex items-center gap-5 rounded-[2rem] border border-border/20 bg-background/20 backdrop-blur-md p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-background/40 ${profile.shadowColor} ${profile.borderColor}`}
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border/30 bg-background/50 text-muted-foreground transition-all duration-500 group-hover:bg-background group-hover:scale-110 ${profile.color}`}>
              <profile.icon size={24} />
            </div>

            <div className="relative z-10 flex-1 min-w-0">
              <h3 className="text-lg font-semibold tracking-tight text-foreground/90 transition-colors duration-300 group-hover:text-foreground">
                {profile.name}
              </h3>
              <p className="mt-1 truncate text-sm text-muted-foreground/70 transition-colors duration-300 group-hover:text-muted-foreground">
                @{profile.username}
              </p>
            </div>

            <div className="relative z-10 text-muted-foreground/30 transition-all duration-500 group-hover:text-foreground/70 group-hover:translate-x-1 group-hover:-translate-y-1">
              <ExternalLink size={18} />
            </div>
          </motion.a>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
