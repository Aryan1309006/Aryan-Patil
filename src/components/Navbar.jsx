import { motion } from "framer-motion";
import cvPdf from "../assets/Aryan Patil.pdf";

const Navbar = ({ isScroll }) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`w-full z-50 text-white p-3 px-6 flex justify-between items-center sticky top-0 transition-colors duration-300 ${
        isScroll ? "bg-black/80 backdrop-blur-md border-b border-zinc-800" : "bg-transparent"
      }`}
    >
      <a href="#home" className="text-2xl font-bold tracking-tight hover:text-cyan-400 transition">
        Aryan<span className="text-cyan-400">.</span>
      </a>

      <a
        href={cvPdf}
        download="Aryan Patil CV.pdf"
        className="inline-flex min-h-10 items-center justify-center rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        Download CV
      </a>
    </motion.header>
  );
};

export default Navbar;
