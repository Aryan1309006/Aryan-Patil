import { useMemo } from "react";
import { skills } from "../assets/assets";
import { SiReact } from "react-icons/si";
import { motion } from "framer-motion";

export default function TechSkill() {
  const skillCategories = useMemo(
    () => [
      {
        title: "Programming Languages",
        skills: skills.filter((skill) => skill.category === "Programming Languages"),
      },
      {
        title: "Frontend Development",
        skills: skills.filter((skill) => skill.category === "Frontend"),
      },
      {
        title: "Backend Development",
        skills: skills.filter((skill) => skill.category === "Backend"),
      },
      {
        title: "Database",
        skills: skills.filter((skill) => skill.category === "Database"),
      },
      {
        title: "AI & Tools",
        skills: skills.filter((skill) => skill.category === "Tools"),
      },
    ],
    []
  );

  return (
    <section id="skills" className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Heading */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="p-3 sm:p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <SiReact className="text-3xl sm:text-4xl text-cyan-400" />
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-100">
          Tech Arsenal
        </h2>
      </div>

      <hr className="my-6 sm:my-8 border-slate-800" />

      {/* Skill Categories */}
      <div className="space-y-10">
        {skillCategories.map((category) => (
          <div key={category.title}>
            {/* Category Heading */}
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-cyan-400 mb-5">
              {category.title}
            </h3>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 justify-items-center gap-3 sm:gap-4 md:gap-6">
              {category.skills.map((skill, skillIdx) => {
                const Icon = skill.icon;

                return (
                  <motion.div
                    key={skill.name}
                    viewport={{ once: true }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: (skillIdx % 4) * 0.08,
                    }}
                    className="
                      group
                      bg-[#040b18]
                      border border-blue-900/50
                      rounded-2xl sm:rounded-3xl
                      w-full h-28
                      sm:h-32
                      flex flex-col items-center justify-center
                      gap-2 sm:gap-3
                      transition-all duration-300
                      hover:-translate-y-2
                      hover:border-cyan-500
                      hover:shadow-[0_0_25px_rgba(6,182,212,0.2)]
                    "
                  >
                    <Icon
                      className={`
                        text-3xl sm:text-4xl
                        ${skill.color}
                      `}
                    />

                    <h4 className="text-xs sm:text-sm font-medium text-slate-200 text-center px-2">
                      {skill.name}
                    </h4>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
