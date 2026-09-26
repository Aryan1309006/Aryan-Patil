import { skills } from "../assets/assets";
import { SiReact } from "react-icons/si";
import { motion } from "framer-motion";

export default function TechSkill() {
  return (
    <section className="max-w-sm md:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-5 ">
      {/* Heading */}
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="p-3 sm:p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <SiReact className="text-3xl sm:text-4xl text-cyan-400" />
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-100">
          Tech Arsenal
        </h2>
      </div>

      <hr className="my-8 md:my-10 border-slate-800" />

      {/* Skills Grid */}
     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center gap-3 sm:gap-4 md:gap-6">
        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <motion.div
              key={skill.name}
              viewport={{ once: true }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="
                group
                bg-[#040b18]
                border border-blue-900/50
                rounded-2xl sm:rounded-3xl
                w-27.5 h-27.5
                sm:w-32.5 sm:h-32.5
                md:w-37.5 md:h-37.5
                flex flex-col items-center justify-center
                gap-3 sm:gap-4
                transition-all duration-300
                hover:-translate-y-2
                hover:border-cyan-500
                hover:shadow-[0_0_25px_rgba(6,182,212,0.2)]
              "
            >
              <Icon
                className={`
                  text-3xl sm:text-4xl md:text-5xl
                  ${skill.color}
                `}
              />

              <h3 className="text-xs sm:text-sm md:text-base font-medium text-slate-200 text-center px-2">
                {skill.name}
              </h3>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
