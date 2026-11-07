import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import TechSkill from "../components/TechSkill";
import Head from "../components/Head";
import Projects from "../components/Projects";
import Journey from "../components/Journey";
import Githubdata from "../components/Githubdata";
import Certifications from "../components/Certifications";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { ToTop } from "../components/ToTop";

const Hero = () => {
  const [isScroll, setIsScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center flex-col text-white bg-black selection:bg-cyan-500 selection:text-black">
      <Navbar isScroll={isScroll} />
      <main className="w-full flex items-center flex-col">
        <Head />
        <Journey />
        <TechSkill />
        <Projects />
        <Certifications />
        <Githubdata />
        <Contact />
      </main>
      <Footer />
      {isScroll && (
        <div className="fixed bottom-6 right-5 z-40 transition-opacity duration-300">
          <ToTop />
        </div>
      )}
    </div>
  );
};

export default Hero;
