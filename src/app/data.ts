// app/data.ts
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiGit,
  SiPycharm,
  SiNeovim,
  SiJavascript,
  SiTailwindcss,
  SiC,
  SiPython,
  SiOracle,
  SiGeeksforgeeks,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { VscCode } from "react-icons/vsc";

export type TechIcon = { name: string; icon: IconType };
export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
  youtube?: string;
};
export type Education = { institution: string; degree: string; years: string };
export type Certification = {
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  icon: IconType;
};
export type NavLink = { href: string; label: string };

// Tech Stack
export const TECH_STACK_DATA: TechIcon[] = [
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Express", icon: SiExpress },
  { name: "FastAPI", icon: SiFastapi },
  { name: "Flask", icon: SiFlask },
  { name: "Git", icon: SiGit },
  { name: "VS Code", icon: VscCode },
  { name: "PyCharm", icon: SiPycharm },
  { name: "Neovim", icon: SiNeovim },
];

// Skills/Languages
export const SKILLS_LANG_DATA: TechIcon[] = [
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Java", icon: DiJava },
  { name: "C", icon: SiC },
  { name: "Python", icon: SiPython },
];

// Projects
export const PROJECTS_DATA: Project[] = [
  {
    id: "agrisenseai",
    title: "AgriSenseAI",
    category: "Full Stack Web Application",
    description:
      "Intelligent agriculture platform with full-stack implementation. Built complete frontend, backend, and database integration with ML models for real-time crop insights and responsive UI.",
    tech: ["HTML/CSS", "JavaScript", "Node.js", "FastAPI", "MongoDB"],
    image: "/projects/agrisenseai.jpg",
    github: "https://github.com/sumitahmed/rupayan_roll",
    demo: "",
    youtube: "https://youtu.be/0L4mGsF0P1s?si=0FhQ1__IU1Qm8ujc",
  },
  {
    id: "nyaysarthi",
    title: "NyaySarthi",
    category: "AI Web Application",
    description:
      "AI-powered legal chatbot interface providing judiciary assistance. Designed complete UI/UX and implemented responsive frontend for seamless user interaction.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/nyaysarthi.jpg",
    github: "https://github.com/sumitahmed/NyaySarthi-Updated-ui-ux",
    demo: "",
    youtube: "",
  },
];

// Education
export const EDUCATION_DATA: Education[] = [
  {
    institution: "RCC Institute of Information Technology",
    degree: "B.Tech ECE",
    years: "2023-2027",
  },
  {
    institution: "Barrackpore Govt. High School",
    degree: "Class XII",
    years: "2021-2023",
  },
];

// Certifications
export const CERTIFICATIONS_DATA: Certification[] = [
  {
    title: "Oracle Cloud Infrastructure Networking Professional",
    issuer: "Oracle",
    issueDate: "Oct 2025",
    credentialId: "",
    verificationUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=5D23408AD89DC0DA9C8A03DD14209B7F650EDD11CAD24AF9E1E4AA65054A1DBE",
    icon: SiOracle,
  },
  {
    title: "DSA Certification",
    issuer: "GeeksforGeeks",
    issueDate: "2025",
    credentialId: "",
    verificationUrl: "",
    icon: SiGeeksforgeeks,
  },
];

// Navigation Links
export const NAV_LINKS: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
];
