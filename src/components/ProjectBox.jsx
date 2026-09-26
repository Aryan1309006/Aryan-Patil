import React from "react";
import { SiGithub } from "react-icons/si";
import { HiLink } from "react-icons/hi";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ProjectBox = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="w-full md:max-w-full rounded-xl overflow-hidden border border-slate-700 bg-gray-950 hover:border-emerald-500/40 transition-all duration-300"
    >
      {/* Project Image */}
      <div className="relative w-full aspect-video overflow-hidden group">
        <img
          loading="lazy"
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
        />

        {/* Grey Shadow Overlay */}
        <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/40 transition-all duration-500 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-4 md:p-5">
        {/* Title + Tech Stack */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h3 className="text-lg sm:text-xl font-bold">
            {project.title}
          </h3>

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((item, index) => {
              const Icon = item.icon;
              return (
                <Icon
                  key={index}
                  className={`${item.color} text-xl sm:text-2xl`}
                />
              );
            })}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-400 mt-3 text-sm sm:text-base leading-6">
          {project.description}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-4 border-t border-slate-800">
        <a
          href={project.live}
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition"
        >
          <HiLink className="text-lg" />
          <span className="text-sm sm:text-base cursor-pointer">
            Live Demo
          </span>
        </a>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition cursor-pointer"
        >
          <SiGithub className="text-2xl sm:text-3xl" />
        </a>
      </div>
    </motion.div>
  );
};

export default ProjectBox;