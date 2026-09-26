import { LuBadgeCheck } from "react-icons/lu";
import { certifications } from "../assets/assets";

export default function Certifications() {
  return (
    <section className="max-w-4xl mx-auto py-5 px-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <LuBadgeCheck className="text-3xl text-cyan-400" />
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Cirtification
        </h2>
      </div>
      <hr className="my-6 border-slate-800" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="rounded-xl overflow-hidden border border-slate-700 bg-gray-950 hover:border-emerald-500/40 hover:-translate-y-2 transition"
          >
            {/* Certificate Image */}
            {/* Certificate Image */}
            <div className="relative w-full aspect-[4/3] bg-gray-900 flex items-center justify-center overflow-hidden group">
              <img
                src={cert.image}
                alt={cert.title}
                loading="lazy"
                className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
              />

              {/* Dark Overlay on Hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 pointer-events-none" />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold">{cert.title}</h3>

              <p className="text-blue-400  mt-1">{cert.issuer}</p>

              <p className="text-zinc-400 text-sm mt-1">{cert.date}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-cyne-500/10 text-blue-400 hover:text-blue-300text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <button
                onClick={() =>
                  window.open(cert.image, "_blank", "noopener,noreferrer")
                }
                className="mt-6 w-full py-2 rounded-lg bg-blue-400 hover:bg-blue-300 transition cursor-pointer"
              >
                View Certificate
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
