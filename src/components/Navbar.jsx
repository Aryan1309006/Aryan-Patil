import React from "react";
import { useState } from "react";
import { motion } from "framer-motion";

const Navbar = ({ isScroll }) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  setTimeout(() => {
    setTime(new Date().toLocaleTimeString());
  }, 1000);
  return (

    <motion.div initial={{opacity:0,y:-20}}  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 1 }} className={`w-full z-50 text-white p-3 pl-4 pr-4 flex justify-between items-center sticky top-0 ${isScroll ? "bg-black/20 backdrop-blur-sm" : "bg-black"}`}>
      <div className="text-2xl ">Aryan</div>

      <div className="text-gray-300">{time}</div>

    </motion.div>
  );
};

export default Navbar;
