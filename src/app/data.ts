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
  SiPython
} from "react-icons/si";

import { DiJava } from "react-icons/di";  // Java icon from DevIcons
import { VscCode } from "react-icons/vsc";  // ✅ VS Code icon from VS Code Icons

// Tech Stack
export const TECH_STACK_DATA: { name: string; icon: IconType }[] = [
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Express", icon: SiExpress },
  { name: "FastAPI", icon: SiFastapi },
  { name: "Flask", icon: SiFlask },
  { name: "Git", icon: SiGit },
  { name: "VS Code", icon: VscCode },  // ✅ Fixed - using VscCode from vsc library
  { name: "PyCharm", icon: SiPycharm },
  { name: "Neovim", icon: SiNeovim },
];

// Skills/Languages
export const SKILLS_LANG_DATA: { name: string; icon: IconType }[] = [
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Java", icon: DiJava },
  { name: "C", icon: SiC },
  { name: "Python", icon: SiPython },
];

// Projects
export const PROJECTS_DATA = [
  {
    id: "agrisenseai",
    title: "AgriSenseAI",
    category: "Full Stack Web Application",
    description: "Intelligent agriculture platform with full-stack implementation. Built complete frontend, backend, and database integration with ML models for real-time crop insights and responsive UI.",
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
    description: "AI-powered legal chatbot interface providing judiciary assistance. Designed complete UI/UX and implemented responsive frontend for seamless user interaction.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/nyaysarthi.jpg",
    github: "https://github.com/sumitahmed/NyaySarthi-Updated-ui-ux",
    demo: "",
    youtube: "",
  },
];

// Education
export const EDUCATION_DATA = [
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

// Navigation Links
export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
];
