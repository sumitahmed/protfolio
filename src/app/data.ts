import type { LucideIcon } from "lucide-react";
import { Code2, Code, Database, FileCode } from "lucide-react";
import { GitIcon } from "@/components/icons/GitIcon";
import { LinuxIcon } from "@/components/icons/LinuxIcon";
import { MongodbIcon } from "@/components/icons/MongodbIcon";
import { NodejsIcon } from "@/components/icons/NodejsIcon";
import { PythonIcon } from "@/components/icons/PythonIcon";
import { ReactIcon } from "@/components/icons/ReactIcon";
import { VscodeIcon } from "@/components/icons/VscodeIcon";
import { FastapiIcon } from "@/components/icons/FastapiIcon";



export const SKILLS_DATA: { name: string; icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>> }[] = [
  // Programming Languages
  { name: "Python", icon: PythonIcon },
  { name: "JavaScript", icon: Code2 },
  { name: "Java", icon: Code },
  { name: "C++", icon: FileCode },
  { name: "C", icon: Code },
  
  // Frontend & Backend
  { name: "React", icon: ReactIcon },
  { name: "Node.js", icon: NodejsIcon },
  { name: "FastAPI", icon: FastapiIcon },
  { name: "MongoDB", icon: MongodbIcon },
  
  // Tools & Environment
  { name: "VS Code", icon: VscodeIcon },
  { name: "Git", icon: GitIcon },
  { name: "Linux", icon: LinuxIcon },
];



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




export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
];
