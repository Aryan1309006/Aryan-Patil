import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = ({ isScroll }) => {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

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

      <div className="text-gray-300 text-sm sm:text-base font-mono tabular-nums">
        {time}
      </div>
    </motion.header>
  );
};

export default Navbar;
