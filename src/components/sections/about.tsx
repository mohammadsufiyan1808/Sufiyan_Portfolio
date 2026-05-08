"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { STATS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Sparkles, Zap, Target, Heart } from "lucide-react";

const ABOUT_CARDS = [
  {
    icon: Sparkles,
    title: "Design-Driven",
    description:
      "I believe great software starts with great design. Every pixel matters, every interaction counts.",
  },
  {
    icon: Zap,
    title: "Performance First",
    description:
      "Building blazing-fast applications that deliver seamless user experiences at any scale.",
  },
  {
    icon: Target,
    title: "Detail Oriented",
    description:
      "From micro-animations to architecture, I sweat the small stuff so the big picture shines.",
  },
  {
    icon: Heart,
    title: "User Focused",
    description:
      "Creating intuitive interfaces that delight users and solve real problems elegantly.",
  },
];

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={isInView ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="text-5xl md:text-6xl font-bold gradient-text tabular-nums tracking-tighter"
    >
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {value}+
        </motion.span>
      ) : (
        "0"
      )}
    </motion.span>
  );
}

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="relative">
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[150px] pointer-events-none -translate-y-1/2 mix-blend-screen" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="About Me"
          title="Turning vision into digital reality"
          description="Full-stack developer focused on building scalable, modern, and immersive web applications using cutting-edge technologies."
        />

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start mt-8">
          {/* Left: About text + stats */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              className="space-y-6 text-base sm:text-lg text-muted-foreground/90 leading-relaxed font-light"
            >
              <p>
                I am Mohammad Sufiyan, a Computer Science engineering student passionate about full-stack development, scalable architectures, and modern web experiences.
              </p>
              <p>
                I enjoy building production-level applications by combining frontend engineering, backend systems, and AI-driven concepts to create impactful digital solutions.
              </p>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 sm:gap-6"
            >
              {STATS.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={fadeInUp}
                  className="group rounded-3xl border border-border/20 bg-background/20 backdrop-blur-md p-6 sm:p-8 transition-all duration-700 hover:border-primary/30 hover:bg-background/40 hover:shadow-[0_20px_40px_-15px_rgba(124,108,246,0.1)]"
                >
                  <AnimatedCounter value={stat.value} />
                  <p className="mt-3 text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground/70">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Feature cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid sm:grid-cols-2 gap-4 sm:gap-6"
          >
            {ABOUT_CARDS.map((card) => (
              <motion.div
                key={card.title}
                variants={fadeInUp}
                className="group relative rounded-3xl border border-border/20 bg-background/20 backdrop-blur-md p-6 sm:p-8 transition-all duration-700 hover:border-primary/30 hover:bg-background/40 hover:shadow-[0_20px_40px_-15px_rgba(124,108,246,0.1)] hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-6 inline-flex items-center justify-center rounded-2xl border border-border/30 bg-background/50 shadow-inner p-4 text-primary transition-colors duration-500 group-hover:bg-primary/10 group-hover:border-primary/30 group-hover:scale-110">
                    <card.icon size={24} />
                  </div>
                  <h3 className="mb-3 text-lg font-semibold text-foreground tracking-tight transition-colors group-hover:text-primary">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground/80 leading-relaxed font-light">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
