import {
  Code2,
  Palette,
  Server,
  Database,
  Globe,
  Terminal,
  Cpu,
  Layout,
  Network,
  Binary,
  CodeSquare,
  Trophy,
  Monitor,
  Brain,
  Cloud,
  Wrench,
  GitBranch,
  Settings,
  Box,
  Award,
  Shield,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ──────────────────────────────────
   Navigation
   ────────────────────────────────── */

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;

/* ──────────────────────────────────
   Stats
   ────────────────────────────────── */

export const STATS = [
  { label: "Hackathons Won", value: 1 },
  { label: "Projects Built", value: 10 },
  { label: "Global Rank", value: 250 },
  { label: "Technologies", value: 15 },
] as const;

/* ──────────────────────────────────
   Projects
   ────────────────────────────────── */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: string;
  image: string;
  github: string;
  demo: string;
  featured: boolean;
}

export const PROJECT_CATEGORIES = [
  "All",
  "Full Stack",
  "Frontend",
  "Backend",
] as const;

export const PROJECTS: Project[] = [
  {
    id: "resqnet-ai",
    title: "ResQNet AI",
    description:
      "AI-powered emergency coordination platform automating ambulance dispatch and hospital allocation.",
    longDescription:
      "Built an AI-powered emergency coordination platform to automate ambulance dispatch and hospital allocation during emergencies. It features a smart triage and dispatch system, real-time tracking, hospital coordination, and live communication workflows.",
    techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    category: "Full Stack",
    image: "/REQNET.png",
    github: "https://github.com/mohammadsufiyan1808/RESQNET.git",
    demo: "https://resqnetai.vercel.app/",
    featured: true,
  },
  {
    id: "alumni-gate",
    title: "Alumni Gate",
    description:
      "Full-stack placement portal with job listings, dashboards, and scalable backend architecture.",
    longDescription:
      "Built a full-stack campus placement portal with dedicated student dashboards, job listings, advanced search filtering systems, and a modular, scalable REST API architecture.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    category: "Full Stack",
    image: "/Alumni Gate.png",
    github: "https://github.com/mohammadsufiyan1808/AlumniGate-CampusPlacementPortal.git",
    demo: "https://alumni-gate.vercel.app/",
    featured: true,
  },
  {
    id: "wander-hotels",
    title: "WanderHotels",
    description:
      "Modern hotel booking platform with authentication, interactive maps, and Cloudinary image storage.",
    longDescription:
      "Developed an Airbnb-inspired full-stack hotel booking platform featuring a complete authentication system, listing management, reviews, ratings, interactive map integration, and secure cloud image uploads.",
    techStack: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap", "Cloudinary"],
    category: "Full Stack",
    image: "/Wander Hotels.png",
    github: "https://github.com/mohammadsufiyan1808/Project-Wanderlust.git",
    demo: "https://project-wander-hotels.onrender.com/listings",
    featured: true,
  },
  {
    id: "healthcare-ai",
    title: "AI Healthcare Monitoring",
    description:
      "Data processing pipeline for healthcare patient information extraction and analysis.",
    longDescription:
      "Designed a data processing pipeline for healthcare patient information extraction and analysis during a 24-hour hackathon, architecting and delivering a complete AI-powered monitoring solution under tight time constraints.",
    techStack: ["Python", "Salesforce Agentforce", "REST APIs"],
    category: "Full Stack",
    image: "/REQNET.png", // Placeholder image, replace with actual screenshot when ready
    github: "https://github.com/mohammadsufiyan1808",
    demo: "#",
    featured: true,
  },
];

/* ──────────────────────────────────
   Experience / Timeline
   ────────────────────────────────── */

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  techUsed: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Full Stack Developer Intern",
    company: "nestBookings",
    period: "May 2026 — July 2026",
    description:
      "Developing a scalable real estate platform integrated with CRM systems for managing projects and customer workflows.",
    highlights: [
      "Building responsive frontend experiences using Next.js and Tailwind CSS.",
      "Contributing to backend services and API development using NestJS and PostgreSQL.",
      "Improving scalability, usability, and system architecture for modern real estate operations.",
    ],
    techUsed: ["Next.js", "NestJS", "PostgreSQL", "Tailwind CSS", "Ant Design" , "Redis" , "Docker"],
  },
  {
    id: "exp-2",
    role: "Full Stack Web Development Intern",
    company: "ZENIX Automotive",
    period: "Feb 2026 — Apr 2026",
    description:
      "Developed backend services for an EV charging platform enabling booking and pre-booking of charging slots.",
    highlights: [
      "Implemented booking workflows and Razorpay payment gateway integration.",
      "Built features for both customers and charging station hosts.",
      "Improved operational efficiency and user experience through scalable architecture.",
    ],
    techUsed: ["Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Razorpay"],
  },
];

/* ──────────────────────────────────
   Skills
   ────────────────────────────────── */

export interface Skill {
  name: string;
  icon: LucideIcon;
  category: string;
}

export const SKILL_CATEGORIES = [
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "Tools & DevOps",
  "AI/ML",
  "Concepts"
] as const;

export const SKILLS: Skill[] = [
  // Languages
  { name: "C++", icon: Binary, category: "Languages" },
  { name: "Java", icon: CodeSquare, category: "Languages" },
  { name: "Python", icon: Code2, category: "Languages" },
  { name: "JavaScript", icon: Terminal, category: "Languages" },
  { name: "TypeScript", icon: Terminal, category: "Languages" },
  { name: "SQL", icon: Database, category: "Languages" },
  
  
  // Frontend
  { name: "React.js", icon: Code2, category: "Frontend" },
  { name: "Next.js", icon: Monitor, category: "Frontend" },
  { name: "Tailwind CSS", icon: Palette, category: "Frontend" },
  { name: "Bootstrap", icon: Palette, category: "Frontend" },
  { name: "Ant Design", icon: Layout, category: "Frontend" },
  { name: "HTML5", icon: Globe, category: "Frontend" },
  { name: "CSS3", icon: Palette, category: "Frontend" },

  // Backend
  { name: "Node.js", icon: Server, category: "Backend" },
  { name: "Express.js", icon: Server, category: "Backend" },
  { name: "NestJS", icon: Server, category: "Backend" },
  { name: "Flask", icon: Server, category: "Backend" },
  { name: "REST APIs", icon: Network, category: "Backend" },

  // Databases
  { name: "MongoDB", icon: Database, category: "Databases" },
  { name: "PostgreSQL", icon: Database, category: "Databases" },
  { name: "MySQL", icon: Database, category: "Databases" },

  // Tools & DevOps
  { name: "AWS (EC2/S3)", icon: Cloud, category: "Tools & DevOps" },
  { name: "Docker", icon: Box, category: "Tools & DevOps" },
  { name: "Linux", icon: Terminal, category: "Tools & DevOps" },
  { name: "Git / GitHub", icon: GitBranch, category: "Tools & DevOps" },
  { name: "CI/CD", icon: Settings, category: "Tools & DevOps" },
  { name: "Postman", icon: Network, category: "Tools & DevOps" },

  // AI/ML
  { name: "TensorFlow", icon: Brain, category: "AI/ML" },
  { name: "Keras", icon: Brain, category: "AI/ML" },
  { name: "OpenCV", icon: Brain, category: "AI/ML" },
  { name: "MediaPipe", icon: Brain, category: "AI/ML" },
  { name: "NumPy", icon: Brain, category: "AI/ML" },
  { name: "Pandas", icon: Brain, category: "AI/ML" },

  // Concepts
  { name: "DSA", icon: Binary, category: "Concepts" },
  { name: "System Design", icon: Layout, category: "Concepts" },
  { name: "OOPS", icon: CodeSquare, category: "Concepts" },
  { name: "DBMS", icon: Database, category: "Concepts" },
  { name: "OS", icon: Cpu, category: "Concepts" },
  { name: "Networks", icon: Network, category: "Concepts" },
];

/* ──────────────────────────────────
   Achievements
   ────────────────────────────────── */

export const ACHIEVEMENTS = [
  {
    title: "Winner — Salesforce Agentforce Hackathon",
    description: "Secured Top 3 position among 57 participating teams by building innovative AI-driven solutions.",
    icon: Trophy,
  },
  {
    title: "National Shortlist — Google Big Code 2026",
    description: "Ranked among the Top 1,500 candidates across India.",
    icon: Award,
  },
  {
    title: "Salesforce Certified",
    description: "Certified Agentforce Specialist & Salesforce Developer with Agentblazer Champion.",
    icon: Shield,
  },
  {
    title: "Global Rank 250 — CodeChef Starters 224",
    description: "Achieved a top 250 global rank out of thousands of competitive programmers.",
    icon: Terminal,
  },
  {
    title: "Global Rank 3537 — TCS CodeVita 2025",
    description: "Performed exceptionally well in one of the largest global coding competitions.",
    icon: CodeSquare,
  },
];

/* ──────────────────────────────────
   Social Links
   ────────────────────────────────── */

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/mohammadsufiyan1808", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammad-sufiyan-4b15b4322", icon: "linkedin" },
] as const;
