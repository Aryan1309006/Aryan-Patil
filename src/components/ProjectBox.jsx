import { SiGithub } from "react-icons/si";
import { HiLink } from "react-icons/hi";
import { motion } from "framer-motion";

const ProjectBox = ({ project }) => {
  const hasLive = Boolean(project.live && project.live.trim() !== "");
  const hasGithub = Boolean(project.github && project.github.trim() !== "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full h-full rounded-xl overflow-hidden border border-slate-700 bg-gray-950 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Project Image */}
        <div className="relative w-full aspect-video overflow-hidden group bg-gray-900">
          <img
            decoding="async"
            loading="lazy"
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/30 transition-all duration-300 pointer-events-none" />
        </div>

        {/* Content */}
        <div className="p-4 md:p-5">
          {/* Title + Tech Stack */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h3 className="text-lg sm:text-xl font-bold">{project.title}</h3>

            <div className="flex flex-wrap gap-2">
              {project.techStack.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Icon
                    key={index}
                    className={`${item.color} text-xl`}
                    aria-hidden="true"
                  />
                );
              })}
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-4 border-t border-slate-800">
        {hasLive ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
          >
            <HiLink className="text-lg" />
            <span className="text-sm font-medium">Live Demo</span>
          </a>
        ) : (
          <span className="flex items-center gap-2 text-gray-500 text-sm">
            <HiLink className="text-lg" />
            <span>Coming Soon</span>
          </span>
        )}

        {hasGithub ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="text-gray-400 hover:text-white transition"
          >
            <SiGithub className="text-2xl" />
          </a>
        ) : (
          <span
            aria-label="Private repository"
            className="text-gray-600 cursor-not-allowed"
          >
            <SiGithub className="text-2xl" />
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectBox;
