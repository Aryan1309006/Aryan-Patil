import React from "react";
import { TypeAnimation } from "react-type-animation";
import Aryan from "../assets/aryan.jpg";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { SiGithub, SiX, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export const MediaIcons = [
  {
    id: 1,
    name: "GitHub",
    icon: SiGithub,
    link: "https://github.com/Aryan1309006",
    color: "text-white",
  },
  {
    id: 2,
    name: "LinkedIn",
    icon: FaLinkedin,
    link: "https://linkedin.com/in/aryan-patil-357083331",
    color: "text-[#0A66C2]",
  },
  {
    id: 3,
    name: "X",
    icon: SiX,
    link: "https://x.com/yourusername",
    color: "text-white",
  },
  {
    id: 4,
    name: "Instagram",
    icon: SiInstagram,
    link: "https://instagram.com/yourusername",
    color: "text-[#E4405F]",
  },
];
const Head = () => {
  return (
    <div className="flex max-w-4xl justify-center flex-wrap p2">
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        transition={{ duration: 1 }}
        animate={{ x: 0, opacity: 1 }}
        className="flex items-center flex-col w-full md:w-1/5"
      >
        <img src={Aryan} alt="Aryan" className="w-40 h-40 rounded-full hover:scale-102" />
        <div className="text-gray-300">
          <FontAwesomeIcon icon={faLocationDot} className="text-gray-300" />
          Mumbai,Maharashtra
        </div>
        <div className="flex items-center gap-6 text-3xl pt-4">
          {MediaIcons.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${item.color} scale-90 hover:scale-110  transition duration-300`}
                aria-label={item.name}
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </motion.div>
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        initial={{ x: 20, opacity: 0 }}
        transition={{ duration: 1 }}
        animate={{ x: 0, opacity: 1 }}
        className=" flex flex-col gap-3 p-2  flex-1 max-w-4xl md:w-3/5 items-center md:items-start "
      >
        <h1 className="font-extrabold md:text-7xl text-5xl">Aryan Patil</h1>
        <h3 className="text-2xl text-gray-300 mt-3 px-3 flex items-center md:items-start">
          Full-Stack Developer | Next.js, React, Node.js
        </h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-gray-400 px-3 flex justify-left md:w-xl md:items-start lg:w-2xl"
        >
          {" "}
          <TypeAnimation
            sequence={[
              "Self-taught Full-Stack Developer from India, specializing in modern web technologies and open-source development. Passionate about building scalable applications with Next.js and contributing to the developer community through open-source projects.",
            ]}
            wrapper="span"
            speed={50}
            cursor={true}
          />
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Head;
