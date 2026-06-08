import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import LoadingScreen from "./components/LoadingScreen";
import InteractiveBg from "./components/InteractiveBg";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import WhyMe from "./components/WhyMe";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Offset-scrolling helpers
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* 1. Fully-animated preloading gate */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {/* 2. Page Content renders dynamically once load sequences exit */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-screen w-full overflow-x-hidden text-white bg-dark-bg selection:bg-brand-primary/30"
          id="scroll-container"
        >
          {/* A. Global Cursor tracker */}
          <CustomCursor />

          {/* B. Parallax Atmosphere & Grid vector spotlights */}
          <InteractiveBg />

          {/* C. Minimalist Navigation */}
          <Navbar 
            onContactClick={() => handleScrollTo("contact")} 
          />

          {/* D. Scroll-anchored sections */}
          <main className="relative z-10 w-full">
            {/* Hero Section */}
            <Hero 
              onWorkClick={() => handleScrollTo("projects")} 
              onContactClick={() => handleScrollTo("contact")} 
            />

            {/* About Me Section with responsive timeline */}
            <About />

            {/* Services Showcase catalog */}
            <Services />

            {/* Landmark work cases */}
            <Projects />

            {/* Tech Stack bento-grid */}
            <TechStack />

            {/* Custom benefit row item showcases */}
            <WhyMe />

            {/* Testimonials sliding reviews */}
            <Testimonials />

            {/* High-fidelity form and unified SLA anchors */}
            <Contact />
          </main>
        </motion.div>
      )}
    </>
  );
}
