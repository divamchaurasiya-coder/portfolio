import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, CheckCircle, Github, Globe } from "lucide-react";

interface HeroProps {
  onWorkClick: () => void;
  onContactClick: () => void;
}

const rotatingRoles = [
  "High-Converting Landing Pages",
  "Tailored Business E-Commerces",
  "Super-Fast NextJS Applications",
  "Prestige Interactive UI/UX Assets"
];

export default function Hero({ onWorkClick, onContactClick }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 3200);
    return () => clearInterval(roleTimer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Animated Brand Chip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800/60 backdrop-blur-md mb-8 shadow-xl"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-450 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span className="text-[11px] font-mono tracking-widest text-[#818cf8] uppercase font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-brand-primary" />
            Available Immediately for Custom Projects
          </span>
        </motion.div>

        {/* Master Headline */}
        <div className="overflow-hidden mb-6 max-w-4xl">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="text-4xl sm:text-6xl md:text-7xl font-sans font-extrabold tracking-tight text-white leading-[1.08]"
          >
            Freelance Web Developer Building{" "}
            <span className="bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(168,85,247,0.15)]">
              Modern Websites
            </span>{" "}
            That Grow Businesses
          </motion.h1>
        </div>

        {/* Rotating Role Sub-Engine */}
        <div className="h-8 mb-10 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-sm sm:text-lg font-mono text-zinc-400 font-medium tracking-wide flex items-center gap-2"
            >
              <span>Specializing in:</span>
              <span className="text-white border-b-2 border-brand-secondary pb-0.5 font-bold">
                {rotatingRoles[roleIndex]}
              </span>
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Floating Interactive CTA Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          {/* Portfolio CTA */}
          <button
            onClick={onWorkClick}
            className="interactive-card w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-sm tracking-wider hover:shadow-[0_0_35px_rgba(168,85,247,0.4)] transition-all hover:scale-[1.03] active:scale-[0.98] duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore My Work</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>

          {/* Contact Strategy CTA */}
          <button
            onClick={onContactClick}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-850 text-zinc-200 hover:text-white font-bold text-sm tracking-wider border border-zinc-800 hover:border-zinc-700 transition-all active:scale-[0.98] duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Discuss Project</span>
            <span className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
          </button>
        </motion.div>

        {/* Social / High-end Trust Credibility Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.65 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 border-t border-zinc-900/80 pt-8 w-full max-w-4xl"
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">5+ Years</span>
            <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase mt-1">Professional Experience</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">50+ Projects</span>
            <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase mt-1">Deploys & Launches</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">100%</span>
            <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase mt-1">On-time Completion</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">99/100</span>
            <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase mt-1">Average PageSpeed</span>
          </div>
        </motion.div>

        {/* Micro-interactive floating down arrow indicators */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-[-10px] flex flex-col items-center cursor-pointer select-none"
          onClick={onWorkClick}
        >
          <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">Scroll to explore</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-brand-primary to-transparent mt-2" />
        </motion.div>

      </div>
    </section>
  );
}
