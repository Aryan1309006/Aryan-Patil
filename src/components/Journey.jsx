import { motion } from "framer-motion";
import { LuMilestone } from "react-icons/lu";

const journeyData = [
  {
    year: "2023",
    title: "Started Programming",
    description:
      "Began learning HTML, CSS, JavaScript and built my first websites.",
  },
  {
    year: "2024",
    title: "Frontend Development",
    description:
      "Focused on React.js, Tailwind CSS, and modern UI development.",
  },
  {
    year: "2025",
    title: "Backend Development",
    description:
      "Learned Node.js, Express, MongoDB and built full-stack projects.",
  },
  {
    year: "2026",
    title: "Full-Stack Development & Project Building",
    description:
      "Building scalable applications and creating modern user experiences.",
  },
];

export default function Journey() {
  return (
    <section
      id="journey"
      className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 text-white overflow-x-hidden"
    >
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <LuMilestone className="text-3xl text-cyan-400" />
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Professional Journey
        </h2>
      </div>

      <hr className="my-6 border-slate-800" />

      <div className="relative mt-8">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-zinc-700 md:-translate-x-1/2" />

        {journeyData.map((item, index) => (
          <motion.div
            key={item.year}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -60 : 60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`relative flex mb-12 md:mb-16 ${
              index % 2 === 0 ? "md:justify-start" : "md:justify-end"
            }`}
          >
            {/* Dot */}
            <div
              className="
                absolute
                left-4
                md:left-1/2
                top-6
                w-4
                h-4
                bg-cyan-400
                rounded-full
                border-4
                border-black
                md:-translate-x-1/2
                z-10
              "
            />

            {/* Card */}
            <div
              className="
                ml-12
                md:ml-0
                w-full
                md:w-[45%]
                rounded-2xl
                border
                border-zinc-800
                bg-zinc-900/70
                backdrop-blur-sm
                p-5
                hover:border-cyan-400
                transition-all
              "
            >
              <span className="text-cyan-400 font-semibold text-sm">
                {item.year}
              </span>

              <h3 className="text-xl md:text-2xl font-bold mt-1">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-2 text-sm sm:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
