import { TypeAnimation } from "react-type-animation";
import Aryan from "../assets/aryan.jpg";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { SiGithub, SiX, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const MediaIcons = [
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
    link: "https://x.com",
    color: "text-white",
  },
  {
    id: 4,
    name: "Instagram",
    icon: SiInstagram,
    link: "https://instagram.com",
    color: "text-[#E4405F]",
  },
];

const Head = () => {
  return (
    <section id="home" className="flex max-w-4xl justify-center flex-wrap p-2 pt-8 sm:pt-12">
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        transition={{ duration: 0.8 }}
        animate={{ x: 0, opacity: 1 }}
        className="flex items-center flex-col w-full md:w-1/4"
      >
        <img
          src={Aryan}
          alt="Aryan Patil"
          className="w-40 h-40 rounded-full object-cover shadow-lg shadow-cyan-500/10 hover:scale-105 transition duration-300"
        />
        <div className="text-gray-300 flex items-center gap-1.5 mt-3 text-sm">
          <FontAwesomeIcon icon={faLocationDot} className="text-cyan-400" />
          <span>Mumbai, Maharashtra</span>
        </div>
        <div className="flex items-center gap-5 text-2xl pt-4">
          {MediaIcons.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${item.color} scale-95 hover:scale-115 transition duration-300`}
                aria-label={item.name}
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        id="about"
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        initial={{ x: 20, opacity: 0 }}
        transition={{ duration: 0.8 }}
        animate={{ x: 0, opacity: 1 }}
        className="flex flex-col gap-3 p-4 flex-1 max-w-4xl md:w-3/4 items-center md:items-start"
      >
        <h1 className="font-extrabold md:text-6xl text-4xl tracking-tight text-center md:text-left">
          Aryan Patil
        </h1>
        <h2 className="text-xl sm:text-2xl text-cyan-400 font-medium text-center md:text-left">
          Full-Stack Developer | Next.js, React, Node.js
        </h2>
        <div className="text-gray-300 text-base sm:text-lg leading-relaxed text-center md:text-left max-w-2xl mt-2">
          <TypeAnimation
            sequence={[
              "Self-taught Full-Stack Developer from India, specializing in modern web technologies and open-source development. Passionate about building scalable applications with Next.js and contributing to the developer community through open-source projects.",
            ]}
            wrapper="span"
            speed={50}
            cursor={true}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Head;
