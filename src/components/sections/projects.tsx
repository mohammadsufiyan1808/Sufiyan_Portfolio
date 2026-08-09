"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { PROJECTS, PROJECT_CATEGORIES, Project } from "@/lib/constants";
import { ExternalLink, Code2, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 20, scale: 0.95, filter: "blur(5px)" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.76, 0, 0.24, 1] }}
      className={`group relative min-w-0 ${
        project.featured ? "md:col-span-2 md:row-span-1" : ""
      }`}
    >
      <div className="relative h-full overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-border/20 bg-background/20 backdrop-blur-md transition-all duration-700 hover:border-primary/30 hover:bg-background/40 hover:shadow-[0_20px_40px_-15px_rgba(124,108,246,0.15)]">
        {/* Glow behind card */}
        <div className="absolute inset-0 bg-linear-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        
        {/* Image placeholder */}
        <div className="relative m-2.5 sm:m-3 aspect-video overflow-hidden rounded-[1.15rem] sm:rounded-[1.5rem] bg-card/40 border border-border/10">
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-0">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-accent/5 opacity-50 transition-transform duration-700 group-hover:scale-105 mix-blend-overlay" />
              <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 group-hover:scale-110 opacity-0 group-hover:opacity-100">
                <div className="text-center">
                  <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-background/50 backdrop-blur-md border border-border/30 flex items-center justify-center shadow-xl">
                    <ArrowUpRight size={24} className="text-primary/70" />
                  </div>
                </div>
              </div>
            </a>
          ) : (
            <div className="absolute inset-0 z-0">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-accent/5 opacity-50 transition-transform duration-700 group-hover:scale-105 mix-blend-overlay" />
            </div>
          )}

          {/* Hover overlay */}
          {(project.github || project.demo) && (
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100 hidden md:flex items-end justify-between p-5 lg:p-6 pointer-events-none">
              <div className="flex flex-wrap gap-3 lg:gap-4 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 pointer-events-auto relative z-10">
                {project.github && (
                  <MagneticButton intensity={0.2}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/50 backdrop-blur-md px-4 lg:px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-background/80 hover:text-primary whitespace-nowrap"
                    >
                      <Code2 size={16} />
                      Code
                    </a>
                  </MagneticButton>
                )}
                {project.demo && (
                  <MagneticButton intensity={0.2}>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 lg:px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground shadow-xl whitespace-nowrap"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </MagneticButton>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="px-5 sm:px-8 pb-6 sm:pb-8 pt-4 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-primary/70">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-[10px] font-medium text-primary">
                Featured
              </span>
            )}
          </div>

          <h3 className="mb-3 text-xl sm:text-2xl font-semibold text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>

          <p className="mb-6 text-sm text-muted-foreground/90 leading-relaxed line-clamp-2">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="max-w-full wrap-break-word rounded-full border border-border/30 bg-background/30 backdrop-blur-sm px-3 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors group-hover:border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.github || project.demo) && (
            <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row md:hidden">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border/50 bg-background/40 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background/70 hover:text-primary"
                >
                  <Code2 size={16} />
                  Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-4 py-3 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => {
          if (p.category === activeCategory) return true;
          if (
            p.category === "Full Stack" &&
            (activeCategory === "Frontend" || activeCategory === "Backend")
          ) {
            return true;
          }
          return false;
        });

  return (
    <SectionWrapper id="projects">
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="Featured Work"
          title="Projects that define my craft"
          description="A curated selection of projects showcasing my expertise in design, development, and problem-solving."
        />

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="mb-12 sm:mb-16 flex flex-wrap gap-2.5 sm:gap-3"
        >
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 sm:px-6 py-2.5 text-sm font-medium transition-all duration-500 border whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-foreground text-background border-foreground shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                  : "bg-background/20 text-muted-foreground border-border/30 hover:bg-background/40 hover:text-foreground hover:border-border/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
