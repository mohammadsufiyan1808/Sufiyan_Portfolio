"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { SOCIAL_LINKS } from "@/lib/constants";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { sendEmail } from "@/app/actions/contact";
import {
  Send,
  Mail,
  MapPin,
  Globe,
  Link2,
  MessageCircle,
  Pen,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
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

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const formData = new FormData(e.currentTarget);
    const result = await sendEmail(formData);

    setIsSubmitting(false);

    if (result.success) {
      setStatus("success");
      formRef.current?.reset();
      // Reset success message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } else {
      setStatus("error");
      setErrorMessage(result.error || "Something went wrong. Please try again.");
    }
  };

  return (
    <SectionWrapper id="contact" className="relative">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px] pointer-events-none mix-blend-screen" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          label="Get in Touch"
          title="Let's build something amazing"
          description="I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision."
        />

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-20 mt-12">
          {/* Left - Contact info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-2 space-y-10 min-w-0"
          >
            <motion.div variants={fadeInUp} className="space-y-8">
              <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-inner">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/80 mb-1">Email</p>
                  <a
                    href="mailto:mohammadsufiyan1808@gmail.com"
                    className="block max-w-full break-all text-base sm:text-lg text-foreground hover:text-primary transition-colors duration-300 font-medium"
                  >
                    mohammadsufiyan1808@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-inner">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/80 mb-1">
                    Location
                  </p>
                  <p className="text-lg text-foreground font-medium">
                    Hyderabad, India
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeInUp}>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">
                Connect
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = SOCIAL_ICON_MAP[link.icon] || Globe;
                  return (
                    <MagneticButton key={link.label} intensity={0.2}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border/30 bg-background/30 backdrop-blur-sm text-muted-foreground transition-all duration-500 hover:border-primary/40 hover:bg-background/50 hover:text-primary hover:shadow-[0_0_20px_rgba(124,108,246,0.15)]"
                        aria-label={link.label}
                      >
                        <Icon size={20} />
                      </a>
                    </MagneticButton>
                  );
                })}
              </div>
            </motion.div>

            {/* Resume Download */}
            <motion.div variants={fadeInUp} className="pt-6">
              <MagneticButton intensity={0.2}>
                <a
                  href="/Mohammad_Sufiyan_Atlan.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-border/30 bg-background/30 backdrop-blur-sm px-6 py-3 text-sm font-medium text-foreground transition-all duration-500 hover:bg-foreground/5 hover:border-primary/30 hover:text-primary hover:shadow-[0_0_20px_rgba(124,108,246,0.1)]"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right - Contact form */}
          <motion.form
            ref={formRef}
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-[1.5rem] sm:rounded-[2rem] border border-border/20 bg-background/20 backdrop-blur-xl p-5 sm:p-8 md:p-10 space-y-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] relative overflow-hidden"
          >
             {/* Glow behind form */}
             <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 relative z-10">
              <div className="space-y-3">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-semibold text-muted-foreground/80 uppercase tracking-wider pl-1"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full rounded-2xl border border-border/30 bg-background/40 px-4 sm:px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground/30 transition-all duration-300 focus:border-primary/50 focus:bg-background/60 focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:opacity-50"
                />
              </div>
              <div className="space-y-3">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-semibold text-muted-foreground/80 uppercase tracking-wider pl-1"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full rounded-2xl border border-border/30 bg-background/40 px-4 sm:px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground/30 transition-all duration-300 focus:border-primary/50 focus:bg-background/60 focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:opacity-50"
                />
              </div>
            </div>

            <div className="space-y-3 relative z-10">
              <label
                htmlFor="contact-subject"
                className="text-xs font-semibold text-muted-foreground/80 uppercase tracking-wider pl-1"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="Project Inquiry"
                className="w-full rounded-2xl border border-border/30 bg-background/40 px-4 sm:px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground/30 transition-all duration-300 focus:border-primary/50 focus:bg-background/60 focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:opacity-50"
              />
            </div>

            <div className="space-y-3 relative z-10">
              <label
                htmlFor="contact-message"
                className="text-xs font-semibold text-muted-foreground/80 uppercase tracking-wider pl-1"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-2xl border border-border/30 bg-background/40 px-4 sm:px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground/30 transition-all duration-300 focus:border-primary/50 focus:bg-background/60 focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:opacity-50"
              />
            </div>

            <div className="pt-4 relative z-10">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex items-center justify-center gap-3 rounded-2xl bg-green-500/10 border border-green-500/20 p-5 text-green-500"
                  >
                    <CheckCircle2 size={20} />
                    <span className="text-sm font-semibold uppercase tracking-wider">Message sent successfully!</span>
                  </motion.div>
                ) : status === "error" ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-center gap-3 rounded-2xl bg-red-500/10 border border-red-500/20 p-5 text-red-500">
                      <AlertCircle size={20} />
                      <span className="text-sm font-semibold uppercase tracking-wider">{errorMessage}</span>
                    </div>
                    <MagneticButton intensity={0.2} className="block w-full">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground px-5 sm:px-8 py-5 text-sm font-semibold uppercase tracking-wider text-background transition-all duration-500 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_30px_rgba(124,108,246,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Try Again
                        <Send size={18} />
                      </button>
                    </MagneticButton>
                  </motion.div>
                ) : (
                  <MagneticButton intensity={0.2} className="block w-full">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground px-5 sm:px-8 py-5 text-sm font-semibold uppercase tracking-wider text-background transition-all duration-500 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_30px_rgba(124,108,246,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          Sending...
                          <Loader2 size={18} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send
                            size={18}
                            className="transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1"
                          />
                        </>
                      )}
                    </button>
                  </MagneticButton>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </div>
    </SectionWrapper>
  );
}

