import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { ToTop } from "./ToTop";

const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-800 bg-[#020617]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold">
              <span className="text-white">Aryan</span>
              <span className="text-cyan-400">.</span>
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed text-sm">
              Full Stack Developer passionate about building responsive,
              scalable, and user-friendly web applications using modern
              technologies.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-sm text-gray-400">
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
                <a href="#skills" className="hover:text-cyan-400 transition">
                  Skills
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
                <a href="#certifications" className="hover:text-cyan-400 transition">
                  Certifications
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
            <h3 className="text-lg font-semibold text-white mb-4">
              Connect
            </h3>

            <div className="space-y-4">
              <a
                href="mailto:aryanpatil13092006@gmail.com"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-cyan-400 transition break-all"
              >
                <FiMail className="text-cyan-400 text-base shrink-0" />
                aryanpatil13092006@gmail.com
              </a>

              <div className="flex gap-3 pt-2">
                <a
                  href="https://github.com/Aryan1309006"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl border border-slate-700 flex items-center justify-center hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all duration-300"
                >
                  <FiGithub size={18} />
                </a>

                <a
                  href="https://linkedin.com/in/aryan-patil-357083331"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl border border-slate-700 flex items-center justify-center hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all duration-300"
                >
                  <FiLinkedin size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Aryan Patil. All Rights Reserved.
          </p>

          <ToTop />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
