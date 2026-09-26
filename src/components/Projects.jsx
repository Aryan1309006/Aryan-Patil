import React from "react";
import ProjectBox from "./ProjectBox";
import { projects } from "../assets/assets";
import { SiCodeberg, SiReact } from "react-icons/si";
import { BiCodeAlt } from "react-icons/bi";
import { motion } from "framer-motion";

const Projects = () => {
  const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-5">
      <div className="flex gap-2 items-center">
        <div className="p-3 sm:p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <BiCodeAlt className="text-3xl sm:text-4xl text-cyan-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Featured Projects
        </h1>
      </div>

      <hr className="my-6 md:my-8 border-slate-800" />

     <motion.div
  className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.15 }}
>
  {projects.map((project, id) => (
    <motion.div key={id} variants={cardVariants}>
      <ProjectBox project={project} />
    </motion.div>
  ))}
</motion.div>
    </section>
  );
};

export default Projects;
