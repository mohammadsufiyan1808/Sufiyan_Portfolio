"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { SKILLS, SKILL_CATEGORIES } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      {/* Background accent */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[150px] pointer-events-none mix-blend-screen" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="Skills & Tools"
          title="Technologies I work with"
          description="A comprehensive toolkit spanning frontend, backend, mobile, and DevOps — constantly evolving with the industry."
        />

        <div className="space-y-12 sm:space-y-16 mt-8">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const catSkills = SKILLS.filter((s) => s.category === category);

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: catIdx * 0.1, ease: [0.76, 0, 0.24, 1] }}
              >
                {/* Category label */}
                <h3 className="mb-8 text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">
                  {category}
                </h3>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6"
                >
                  {catSkills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      variants={fadeInUp}
                      whileHover={{
                        y: -8,
                        scale: 1.02,
                        transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
                      }}
                      className="group relative flex min-h-32 flex-col items-center justify-center gap-4 rounded-[1.25rem] sm:rounded-[1.5rem] border border-border/20 bg-background/20 backdrop-blur-md p-4 sm:p-6 transition-all duration-700 hover:border-primary/30 hover:bg-background/40 hover:shadow-[0_20px_40px_-15px_rgba(124,108,246,0.15)] cursor-default overflow-hidden"
                    >
                      {/* Hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none" />

                      <div className="relative z-10 flex flex-col items-center">
                        {/* Icon */}
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background/50 border border-border/30 text-primary/70 shadow-inner transition-all duration-500 group-hover:bg-primary/10 group-hover:text-primary group-hover:scale-110 group-hover:border-primary/30">
                          <skill.icon size={24} />
                        </div>

                        {/* Name */}
                        <span className="mt-4 max-w-full break-words text-center text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-muted-foreground transition-colors duration-500 group-hover:text-foreground">
                          {skill.name}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
