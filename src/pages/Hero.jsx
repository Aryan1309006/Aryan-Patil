import React from "react";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import TechSkill from "../components/TechSkill";
import Head from "../components/Head";
import Projects from "../components/Projects";
import Journey from "../components/Journey";
import Githubdata from "../components/Githubdata";
import Cirtification from "../components/Cirtification";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { ToTop } from "../components/ToTop";

const Hero = () => {
  const [isScroll, setIsScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScroll(true);
      } else {
        setIsScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div className=" max-w-screen max-h-full flex items-center flex-col text-white bg-black">
      <Navbar isScroll={isScroll} />
      <div className="flex items-center flex-col">
        <Head />
        <Journey />
        <TechSkill />
        <Projects />
        <Cirtification />
        <Githubdata />
        <Contact />
      </div>
      <Footer />
      <div className="fixed bottom-6 right-5">
        <ToTop />
      </div>
    </div>
  );
};

export default Hero;
