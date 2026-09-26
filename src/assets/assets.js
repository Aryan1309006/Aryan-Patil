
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
    image: "https://picsum.photos/600/400?random=1",
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application featuring authentication, product management, cart functionality, and secure payments.",
    techStack: [
      { icon: SiReact, color: "text-blue-400" },
      { icon: SiTailwindcss, color: "text-cyan-400" },
      { icon: SiNodedotjs, color: "text-green-500" },
      { icon: SiExpress, color: "text-gray-400" },
      { icon: SiMongodb, color: "text-green-500" },
    ],
  },

  {
    id: 2,
    image: "https://picsum.photos/600/400?random=2",
    title: "Task Manager",
    description:
      "A productivity application that helps users organize, prioritize, and track daily tasks with real-time updates.",
    techStack: [
      { icon: SiReact, color: "text-blue-400" },
      { icon: SiRedux, color: "text-purple-500" },
      { icon: SiTailwindcss, color: "text-cyan-400" },
      { icon: SiNodedotjs, color: "text-green-500" },
      { icon: SiMongodb, color: "text-green-500" },
    ],
  },

  {
    id: 3,
    image: "https://picsum.photos/600/400?random=3",
    title: "Developer Portfolio",
    description:
      "A modern personal portfolio showcasing projects, skills, achievements, and contact information with smooth animations.",
    techStack: [
      { icon: SiReact, color: "text-blue-400" },
      { icon: SiTailwindcss, color: "text-cyan-400" },
      { icon: SiJavascript, color: "text-yellow-400" },
    ],
  },

  {
    id: 4,
    image: "https://picsum.photos/600/400?random=4",
    title: "Social Media Dashboard",
    description:
      "An analytics dashboard that visualizes social media metrics using interactive charts and responsive design.",
    techStack: [
      { icon: SiNextdotjs, color: "text-white" },
      { icon: SiTypescript, color: "text-blue-500" },
      { icon: SiTailwindcss, color: "text-cyan-400" },
      { icon: SiPostgresql, color: "text-blue-400" },
    ],
  },

  {
    id: 5,
    image: "https://picsum.photos/600/400?random=5",
    title: "Real-Time Chat App",
    description:
      "A messaging platform with authentication, live communication, online status tracking, and responsive UI.",
    techStack: [
      { icon: SiReact, color: "text-blue-400" },
      { icon: SiFirebase, color: "text-yellow-500" },
      { icon: SiTailwindcss, color: "text-cyan-400" },
      { icon: SiJavascript, color: "text-yellow-400" },
    ],
  },

  {
    id: 6,
    image: "https://picsum.photos/600/400?random=6",
    title: "DevOps Deployment System",
    description:
      "A CI/CD deployment pipeline for automating builds, testing, and production deployments using containerization.",
    techStack: [
      { icon: SiDocker, color: "text-blue-500" },
      { icon: SiNodedotjs, color: "text-green-500" },
      { icon: SiExpress, color: "text-gray-400" },
      { icon: SiPostgresql, color: "text-blue-400" },
    ],
  },
];

export const certifications = [
  {
    id: 1,
    title: "Frontend Web Development",
    issuer: "Udemy",
    date: "March 2026",
    credentialId: "UD-FE-2026-001",
    image: "https://picsum.photos/600/400?random=101",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    verifyLink: "#",
  },
  {
    id: 2,
    title: "React.js Advanced",
    issuer: "Coursera",
    date: "January 2026",
    credentialId: "CR-REACT-8742",
    image: "https://picsum.photos/600/400?random=102",
    skills: ["React", "Hooks", "Context API", "Redux", "React Router"],
    verifyLink: "#",
  },
  {
    id: 3,
    title: "Node.js Backend Development",
    issuer: "freeCodeCamp",
    date: "December 2025",
    credentialId: "FCC-NODE-7854",
    image: "https://picsum.photos/600/400?random=103",
    skills: ["Node.js", "Express", "MongoDB", "REST API"],
    verifyLink: "#",
  },
  {
    id: 4,
    title: "Python Programming",
    issuer: "Google",
    date: "October 2025",
    credentialId: "GO-PY-4592",
    image: "https://picsum.photos/600/400?random=104",
    skills: ["Python", "OOP", "Data Structures", "Algorithms"],
    verifyLink: "#",
  },
  {
    id: 5,
    title: "Cloud Fundamentals",
    issuer: "Microsoft",
    date: "August 2025",
    credentialId: "MS-AZ900-9845",
    image: "https://picsum.photos/600/400?random=105",
    skills: ["Azure", "Cloud Computing", "Virtual Machines", "Storage"],
    verifyLink: "#",
  },
  {
    id: 6,
    title: "Git & GitHub Masterclass",
    issuer: "LinkedIn Learning",
    date: "June 2025",
    credentialId: "LI-GIT-2256",
    image: "https://picsum.photos/600/400?random=106",
    skills: ["Git", "GitHub", "Version Control", "Collaboration"],
    verifyLink: "#",
  },
];
