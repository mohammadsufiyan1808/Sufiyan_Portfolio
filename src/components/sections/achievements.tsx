"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { ACHIEVEMENTS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements" className="relative">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[150px] pointer-events-none -translate-y-1/2 mix-blend-screen" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          label="Milestones"
          title="Achievements & Recognition"
          description="A track record of competitive programming and building award-winning solutions."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-4 sm:gap-6 mt-12"
        >
          {ACHIEVEMENTS.map((achievement, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 rounded-[1.5rem] sm:rounded-[2rem] border border-border/20 bg-background/20 backdrop-blur-md p-5 sm:p-8 transition-all duration-700 hover:border-primary/30 hover:bg-background/40 hover:shadow-[0_20px_40px_-15px_rgba(124,108,246,0.15)] overflow-hidden"
            >
              {/* Glow behind card */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              
              <div className="relative z-10 shrink-0">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-inner transition-transform duration-500 group-hover:scale-110 group-hover:bg-primary/20">
                  <achievement.icon size={28} />
                </div>
              </div>
              
              <div className="relative z-10 flex-1">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 transition-colors duration-300 group-hover:text-primary">
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground/80 leading-relaxed font-light">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
