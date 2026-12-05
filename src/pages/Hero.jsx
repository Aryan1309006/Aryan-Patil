import { lazy, Suspense, useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Head from "../components/Head";

const Journey = lazy(() => import("../components/Journey"));
const TechSkill = lazy(() => import("../components/TechSkill"));
const Projects = lazy(() => import("../components/Projects"));
const Certifications = lazy(() => import("../components/Certifications"));
const Githubdata = lazy(() => import("../components/Githubdata"));
const Contact = lazy(() => import("../components/Contact"));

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
        <Suspense
          fallback={
            <div
              role="status"
              className="flex min-h-[40vh] w-full items-center justify-center px-4 py-12"
            >
              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 px-5 py-4 shadow-lg shadow-cyan-950/20">
                <span
                  aria-hidden="true"
                  className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400"
                />
                <span className="text-sm font-medium text-slate-300">
                  Loading portfolio...
                </span>
              </div>
            </div>
          }
        >
          <Journey />
          <TechSkill />
          <Projects />
          <Certifications />
          <Githubdata />
          <Contact />
        </Suspense>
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
