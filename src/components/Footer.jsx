import React from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUp,
} from "react-icons/fi";
import { ToTop } from "./ToTop";

const Footer = () => {
 

  return (
    <footer className=" border-t border-slate-800 bg-[#020617]">
      <div className="max-w-full mx-auto px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold">
              <span className="text-white">Aryan</span>
              <span className="text-cyan-400">.</span>
            </h2>

            <p className="mt-4 text-gray-400 leading-7">
              Full Stack Developer passionate about building
              responsive, scalable, and user-friendly web
              applications using modern technologies.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#home" className="hover:text-cyan-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-cyan-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-cyan-400 transition">
                  Projects
                </a>
              </li>

              <li>
                <a href="#journey" className="hover:text-cyan-400 transition">
                  Journey
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-cyan-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Connect
            </h3>

            <div className="space-y-4">
              <p className="flex items-center gap-3 text-gray-400">
                <FiMail className="text-cyan-400 text-lg" />
                aryanpatil13092006@email.com
              </p>

              <div className="flex gap-4 mt-4">
                <a
                  href="https://github.com/Aryan1309006"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl border border-slate-700 flex items-center justify-center hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all duration-300"
                >
                  <FiGithub size={20} />
                </a>

                <a
                  href="https://linkedin.com/in/your-linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl border border-slate-700 flex items-center justify-center hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all duration-300"
                >
                  <FiLinkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Aryan. All Rights Reserved.
          </p>

          <ToTop/>
        </div>
      </div>
    </footer>
  );
};

export default Footer;