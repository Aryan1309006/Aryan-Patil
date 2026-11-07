import ProjectBox from "./ProjectBox";
import { projects } from "../assets/assets";
import { BiCodeAlt } from "react-icons/bi";
import { motion } from "framer-motion";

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
    y: 30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const Projects = () => {
  return (
    <section id="projects" className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex gap-3 items-center">
        <div className="p-3 sm:p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <BiCodeAlt className="text-3xl sm:text-4xl text-cyan-400" />
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Featured Projects
        </h2>
      </div>

      <hr className="my-6 md:my-8 border-slate-800" />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={cardVariants}>
            <ProjectBox project={project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
