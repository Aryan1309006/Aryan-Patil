import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiSupabase,
  SiOpenai,
  SiGit,
  SiGithub,
  SiPostgresql,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

import cryptovision from "./Images/projects/CryptoVision.png";
import smartstock from "./Images/projects/SmartStock.png";

import Applied_AI_Foundations from "./Images/cirtification/Applied AI Foundations.png";
import Introduction_to_Large_Language_Models from "./Images/cirtification/Introduction to Large Language Models.png";
import Node_Basic from "./Images/cirtification/Node (Basic).png";
import Web_Development_Basics from "./Images/cirtification/Web Development Basics.png";
import Python_Basic from "./Images/cirtification/Python (Basic).png";
import Getting_Started_with_Cybersecurity from "./Images/cirtification/Getting Started with Cybersecurity.png";

export const skills = [
  // Programming Languages
  {
    name: "C",
    icon: SiC,
    color: "text-blue-500",
    category: "Programming Languages",
  },
  {
    name: "C++",
    icon: SiCplusplus,
    color: "text-blue-500",
    category: "Programming Languages",
  },
  {
    name: "Java",
    icon: FaJava,
    color: "text-red-500",
    category: "Programming Languages",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "text-yellow-400",
    category: "Programming Languages",
  },
  {
    name: "Python",
    icon: SiPython,
    color: "text-yellow-400",
    category: "Programming Languages",
  },

  // Frontend
  {
    name: "HTML5",
    icon: SiHtml5,
    color: "text-orange-500",
    category: "Frontend",
  },
  {
    name: "CSS3",
    icon: SiCss,
    color: "text-blue-500",
    category: "Frontend",
  },
  {
    name: "React",
    icon: SiReact,
    color: "text-blue-400",
    category: "Frontend",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "text-white",
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "text-cyan-400",
    category: "Frontend",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "text-blue-500",
    category: "Frontend",
  },
  {
    name: "Redux",
    icon: SiRedux,
    color: "text-purple-500",
    category: "Frontend",
  },
  {
    name: "Framer Motion",
    icon: SiFramer,
    color: "text-pink-500",
    category: "Frontend",
  },

  // Backend
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "text-green-500",
    category: "Backend",
  },
  {
    name: "Express.js",
    icon: SiExpress,
    color: "text-gray-400",
    category: "Backend",
  },

  // Database
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "text-green-500",
    category: "Database",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    color: "text-green-400",
    category: "Database",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "text-blue-500",
    category: "Database",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "text-blue-400",
    category: "Database",
  },

  // Tools & AI
  {
    name: "Git",
    icon: SiGit,
    color: "text-orange-500",
    category: "Tools",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "text-white",
    category: "Tools",
  },
  {
    name: "OpenAI",
    icon: SiOpenai,
    color: "text-white",
    category: "Tools",
  },
  {
    name: "VS Code",
    icon: VscVscode,
    color: "text-blue-400",
    category: "Tools",
  },
];

export const projects = [
  {
    id: 1,
    image: smartstock,
    title: "SmartStock",
    description:
      "A full-stack food inventory management application that helps users track products, monitor expiry dates, manage consumption, and analyze inventory with interactive dashboards and AI-powered suggestions.",
    techStack: [
      { icon: SiReact, color: "text-blue-400" },
      { icon: SiTailwindcss, color: "text-cyan-400" },
      { icon: SiNodedotjs, color: "text-green-500" },
      { icon: SiExpress, color: "text-gray-400" },
      { icon: SiMongodb, color: "text-green-500" },
    ],
    github: "https://github.com/Aryan1309006/SmartStock",
    live: "https://smart-stock13.vercel.app/",
  },
  {
    id: 2,
    image: cryptovision,
    title: "CryptoVision",
    description:
      "A cryptocurrency tracking dashboard built with React and Vite. Provides real-time cryptocurrency prices, market trends, interactive charts, and detailed coin information to help users explore the crypto market.",
    techStack: [
      { icon: SiReact, color: "text-blue-400" },
      { icon: SiTailwindcss, color: "text-cyan-400" },
      { icon: SiJavascript, color: "text-yellow-400" },
    ],
    github: "https://github.com/Aryan1309006",
    live: "https://crypto-vision13.vercel.app",
  },
];

export const certifications = [
  {
    id: 1,
    title: "Applied AI Foundations",
    issuer: "OpenAI Academy",
    date: "June 27, 2026",
    credentialId: "y60ainflaj",
    image: Applied_AI_Foundations,
    skills: ["AI Foundations", "Applied AI", "Prompt Engineering", "LLM Integration"],
    verifyLink: "#",
  },
  {
    id: 2,
    title: "Introduction to Large Language Models",
    issuer: "IBM SkillsBuild",
    date: "June 28, 2026",
    credentialId: "ALM-COURSE_4058915",
    image: Introduction_to_Large_Language_Models,
    skills: ["LLM", "Generative AI", "IBM SkillsBuild", "AI Engineering"],
    verifyLink: "https://skills.yourlearning.ibm.com/certificate/ALM-COURSE_4058915",
  },
  {
    id: 3,
    title: "Node (Basic)",
    issuer: "HackerRank",
    date: "August 31, 2026",
    credentialId: "AA130A63CAOB",
    image: Node_Basic,
    skills: ["Node.js", "Backend Development", "JavaScript", "API Development"],
    verifyLink: "#",
  },
  {
    id: 4,
    title: "Web Development Basics",
    issuer: "IBM SkillsBuild",
    date: "June 27, 2026",
    credentialId: "ALM-COURSE_4058937",
    image: Web_Development_Basics,
    skills: ["Web Development", "HTML", "CSS", "JavaScript", "Frontend Basics"],
    verifyLink: "https://skills.yourlearning.ibm.com/certificate/ALM-COURSE_4058937",
  },
  {
    id: 5,
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "August 30, 2026",
    credentialId: "FF92E1B2CBA4",
    image: Python_Basic,
    skills: ["Python", "Data Structures", "Algorithms", "Problem Solving"],
    verifyLink: "#",
  },
  {
    id: 6,
    title: "Getting Started with Cybersecurity",
    issuer: "IBM SkillsBuild",
    date: "June 25, 2026",
    credentialId: "24d6d67e-d0b3-4334-b471-eaf3fe216380",
    image: Getting_Started_with_Cybersecurity,
    skills: ["Cybersecurity", "Network Security", "Application Security", "Web Security"],
    verifyLink: "https://www.credly.com/badges/24d6d67e-d0b3-4334-b471-eaf3fe216380",
  },
];

export const Achivements = [
  {
    id: 1,
    title: "Applied AI Foundations",
    issuer: "OpenAI Academy",
    date: "June 27, 2026",
    credentialId: "y60ainflaj",
    image: Applied_AI_Foundations,
    skills: ["AI Foundations", "Applied AI", "Prompt Engineering", "LLM Integration"],
    verifyLink: "#",
  },
  {
    id: 2,
    title: "Introduction to Large Language Models",
    issuer: "IBM SkillsBuild",
    date: "June 28, 2026",
    credentialId: "ALM-COURSE_4058915",
    image: Introduction_to_Large_Language_Models,
    skills: ["LLM", "Generative AI", "IBM SkillsBuild", "AI Engineering"],
    verifyLink: "https://skills.yourlearning.ibm.com/certificate/ALM-COURSE_4058915",
  },
  {
    id: 3,
    title: "Node (Basic)",
    issuer: "HackerRank",
    date: "August 31, 2026",
    credentialId: "AA130A63CAOB",
    image: Node_Basic,
    skills: ["Node.js", "Backend Development", "JavaScript", "API Development"],
    verifyLink: "#",
  },
  {
    id: 4,
    title: "Web Development Basics",
    issuer: "IBM SkillsBuild",
    date: "June 27, 2026",
    credentialId: "ALM-COURSE_4058937",
    image: Web_Development_Basics,
    skills: ["Web Development", "HTML", "CSS", "JavaScript", "Frontend Basics"],
    verifyLink: "https://skills.yourlearning.ibm.com/certificate/ALM-COURSE_4058937",
  },
  {
    id: 5,
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "August 30, 2026",
    credentialId: "FF92E1B2CBA4",
    image: Python_Basic,
    skills: ["Python", "Data Structures", "Algorithms", "Problem Solving"],
    verifyLink: "#",
  },
  {
    id: 6,
    title: "Getting Started with Cybersecurity",
    issuer: "IBM SkillsBuild",
    date: "June 25, 2026",
    credentialId: "24d6d67e-d0b3-4334-b471-eaf3fe216380",
    image: Getting_Started_with_Cybersecurity,
    skills: ["Cybersecurity", "Network Security", "Application Security", "Web Security"],
    verifyLink: "https://www.credly.com/badges/24d6d67e-d0b3-4334-b471-eaf3fe216380",
  },
];