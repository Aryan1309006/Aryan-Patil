import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiSass,
  SiFramer,
  SiReact,
  SiRedux,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSupabase,
  SiPostgresql,
  SiFirebase,
  SiDocker,
} from "react-icons/si";

import cryptovision from "../assets/Images/projects/CryptoVision.png";
import smartstock from "../assets/Images/projects/SmartStock.png";
// import Applied_AI_Foundations from "../assets/Images/cirtification/Applied AI Foundations.png"
// skills.js

export const skills = [
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "React", icon: SiReact, color: "text-blue-400" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-cyan-400" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
  { name: "Express", icon: SiExpress, color: "text-gray-400" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
  { name: "Redux", icon: SiRedux, color: "text-purple-500" },
  { name: "SCSS", icon: SiSass, color: "text-pink-500" },
  { name: "Framer", icon: SiFramer, color: "text-pink-500" },
  { name: "Supabase", icon: SiSupabase, color: "text-green-400" },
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
    image: cryptovision ,
    title: "CryptoVision",
    description:
      "A cryptocurrency tracking dashboard built with React and Vite. Provides real-time cryptocurrency prices, market trends, interactive charts, and detailed coin information to help users explore the crypto market.",
    techStack: [
      { icon: SiReact, color: "text-blue-400" },
      { icon: SiTailwindcss, color: "text-cyan-400" },
      { icon: SiJavascript, color: "text-yellow-400" },
    ],
    github: "",
    live: "",
  },
  
];

// export const certifications = [
//   {
//     id: 1,
//     title: "Frontend Web Development",
//     issuer: "Udemy",
//     date: "March 2026",
//     credentialId: "UD-FE-2026-001",
//     image: "https://picsum.photos/600/400?random=101",
//     skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
//     verifyLink: "#",
//   },
//   {
//     id: 2,
//     title: "React.js Advanced",
//     issuer: "Coursera",
//     date: "January 2026",
//     credentialId: "CR-REACT-8742",
//     image: "https://picsum.photos/600/400?random=102",
//     skills: ["React", "Hooks", "Context API", "Redux", "React Router"],
//     verifyLink: "#",
//   },
//   {
//     id: 3,
//     title: "Node.js Backend Development",
//     issuer: "freeCodeCamp",
//     date: "December 2025",
//     credentialId: "FCC-NODE-7854",
//     image: "https://picsum.photos/600/400?random=103",
//     skills: ["Node.js", "Express", "MongoDB", "REST API"],
//     verifyLink: "#",
//   },
//   {
//     id: 4,
//     title: "Python Programming",
//     issuer: "Google",
//     date: "October 2025",
//     credentialId: "GO-PY-4592",
//     image: "https://picsum.photos/600/400?random=104",
//     skills: ["Python", "OOP", "Data Structures", "Algorithms"],
//     verifyLink: "#",
//   },
//   {
//     id: 5,
//     title: "Cloud Fundamentals",
//     issuer: "Microsoft",
//     date: "August 2025",
//     credentialId: "MS-AZ900-9845",
//     image: "https://picsum.photos/600/400?random=105",
//     skills: ["Azure", "Cloud Computing", "Virtual Machines", "Storage"],
//     verifyLink: "#",
//   },
//   {
//     id: 6,
//     title: "Git & GitHub Masterclass",
//     issuer: "LinkedIn Learning",
//     date: "June 2025",
//     credentialId: "LI-GIT-2256",
//     image: "https://picsum.photos/600/400?random=106",
//     skills: ["Git", "GitHub", "Version Control", "Collaboration"],
//     verifyLink: "#",
//   },
// ];

import Applied_AI_Foundations from "../assets/Images/cirtification/Applied AI Foundations.png";
import Introduction_to_Large_Language_Models from "../assets/Images/cirtification/Introduction to Large Language Models.png";
import Node_Basic from "../assets/Images/cirtification/Node (Basic).png";
import Web_Development_Basics from "../assets/Images/cirtification/Web Development Basics.png";
import Python_Basic from "../assets/Images/cirtification/Python (Basic).png";
import Getting_Started_with_Cybersecurity from "../assets/Images/cirtification/Getting Started with Cybersecurity.png";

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