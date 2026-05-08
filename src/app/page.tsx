import dynamic from "next/dynamic";
import { ScrollProgress } from "@/components/ui/scroll-progress";

import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";

const ProjectsSection = dynamic(
  () => import("@/components/sections/projects").then((mod) => mod.ProjectsSection),
  { ssr: true }
);
const ExperienceSection = dynamic(
  () => import("@/components/sections/experience").then((mod) => mod.ExperienceSection),
  { ssr: true }
);
const SkillsSection = dynamic(
  () => import("@/components/sections/skills").then((mod) => mod.SkillsSection),
  { ssr: true }
);
const AchievementsSection = dynamic(
  () => import("@/components/sections/achievements").then((mod) => mod.AchievementsSection),
  { ssr: true }
);
const CodingProfilesSection = dynamic(
  () => import("@/components/sections/coding-profiles").then((mod) => mod.CodingProfilesSection),
  { ssr: true }
);
const ContactSection = dynamic(
  () => import("@/components/sections/contact").then((mod) => mod.ContactSection),
  { ssr: true }
);
const Footer = dynamic(
  () => import("@/components/layout/footer").then((mod) => mod.Footer),
  { ssr: true }
);

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <AchievementsSection />
      <CodingProfilesSection />
      <ContactSection />
      <Footer />
    </>
  );
}
