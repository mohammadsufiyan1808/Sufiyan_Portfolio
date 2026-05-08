"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { EXPERIENCES } from "@/lib/constants";
import { Briefcase } from "lucide-react";

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          label="Experience"
          title="My professional journey"
          description="A timeline of the roles, teams, and challenges that shaped my career as a developer."
        />

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical line — left on mobile, center on desktop */}
          <div className="absolute left-3 sm:left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-border/20 to-transparent md:-translate-x-px" />

          <div className="space-y-12 md:space-y-0">
            {EXPERIENCES.map((exp, i) => {
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: i * 0.1, ease: [0.76, 0, 0.24, 1] }}
                  className="relative md:flex md:items-start md:pb-24"
                >
                  {/* Timeline dot — centered */}
                  <div className="absolute left-3 sm:left-4 md:left-1/2 top-0 -translate-x-1/2 z-10">
                    <div className="relative">
                      <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full border-4 border-background bg-card flex items-center justify-center shadow-[0_0_20px_rgba(124,108,246,0.3)]">
                        <Briefcase size={14} className="text-primary sm:size-4" />
                      </div>
                      <div className="absolute inset-0 rounded-full bg-primary/30 blur-xl animate-pulse-glow" />
                    </div>
                  </div>

                  {/* Spacer — empty side */}
                  <div
                    className={`hidden md:block md:w-1/2 ${
                      isLeft ? "md:order-2" : "md:order-1"
                    }`}
                  />

                  {/* Card side */}
                  <div
                    className={`ml-10 sm:ml-16 md:ml-0 md:w-1/2 ${
                      isLeft
                        ? "md:order-1 md:pr-16"
                        : "md:order-2 md:pl-16"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                      className="group rounded-[1.5rem] sm:rounded-[2rem] border border-border/20 bg-background/20 backdrop-blur-md p-5 sm:p-8 md:p-10 transition-all duration-700 hover:border-primary/30 hover:bg-background/40 hover:shadow-[0_20px_40px_-15px_rgba(124,108,246,0.15)] relative overflow-hidden"
                    >
                      {/* Glow behind card */}
                      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                      
                      <div className="relative z-10">
                        {/* Period */}
                        <span className="mb-2 inline-block text-[11px] font-semibold text-primary/80 uppercase tracking-[0.2em]">
                          {exp.period}
                        </span>

                        <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight transition-colors group-hover:text-primary">
                          {exp.role}
                        </h3>
                        <p className="mb-6 text-sm font-medium text-muted-foreground/80">
                          {exp.company}
                        </p>

                        <p className="mb-6 text-sm text-muted-foreground/90 leading-relaxed font-light">
                          {exp.description}
                        </p>

                        {/* Highlights */}
                        <ul className="mb-8 space-y-3">
                          {exp.highlights.map((h, hi) => (
                            <li
                              key={hi}
                              className="flex items-start gap-3 text-sm text-muted-foreground/80 font-light"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                              <span className="leading-relaxed break-words">{h}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-2">
                          {exp.techUsed.map((tech) => (
                            <span
                              key={tech}
                              className="max-w-full break-words rounded-full border border-border/30 bg-background/30 backdrop-blur-sm px-3 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors group-hover:border-primary/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
