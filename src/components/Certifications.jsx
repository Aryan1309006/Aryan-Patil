import { LuBadgeCheck } from "react-icons/lu";
import { motion } from "framer-motion";
import { certifications } from "../assets/assets";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="p-3 sm:p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <LuBadgeCheck className="text-3xl sm:text-4xl text-cyan-400" />
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-100">
          Achievements and Certifications
        </h2>
      </div>

      <hr className="my-6 sm:my-8 border-slate-800" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-[0_12px_35px_rgba(6,182,212,0.08)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden border-b border-slate-800 bg-slate-900">
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg sm:text-xl font-semibold text-slate-100">
                {cert.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-400">
                {cert.issuer}
              </p>
              <p className="mt-1 text-sm text-slate-400">{cert.date}</p>

              {cert.credentialId && (
                <p className="mt-2 text-xs text-slate-500">
                  Credential ID: <span className="font-mono">{cert.credentialId}</span>
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-cyan-500/10 bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href={cert.verifyLink && cert.verifyLink !== "#" ? cert.verifyLink : cert.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  cert.verifyLink && cert.verifyLink !== "#"
                    ? `Verify ${cert.title}`
                    : `View ${cert.title} certificate`
                }
                className="mt-5 flex min-h-11 w-full items-center justify-center rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                {cert.verifyLink && cert.verifyLink !== "#" ? "Verify Certificate" : "View Certificate"}
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
