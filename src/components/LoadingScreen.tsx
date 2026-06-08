import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Elegant incremental ticker with irregular intervals to feel realistic
    let currentProgress = 0;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 12) + 5;
      currentProgress = Math.min(currentProgress + increment, 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            onComplete();
          }, 600); // Allow slide-up animation to complete
        }, 400); // Hold at 100% for brief second
      }
    }, 85);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="loading-screen"
          className="fixed inset-0 bg-[#030303] z-[9999] flex flex-col justify-between p-8 md:p-12 overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Top Indicator */}
          <div className="flex justify-between items-center text-xs font-mono tracking-widest text-zinc-500 uppercase">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              PARTH GARG / PORTFOLIO v2026
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-brand-secondary"
            >
              LOC / UTC +05:30
            </motion.span>
          </div>

          {/* Central Logo & Progress Percentage */}
          <div className="mx-auto flex flex-col items-center select-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative mb-6"
            >
              {/* Outer glowing geometric wireframe */}
              <div className="absolute inset-[-15px] border border-brand-primary/20 rounded-full animate-spin [animation-duration:12s]" />
              <div className="absolute inset-[-30px] border border-dashed border-brand-secondary/10 rounded-full animate-spin [animation-duration:20s] reverse" />

              <div className="w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center relative overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-brand-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="text-3xl font-extrabold tracking-tighter bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                  PG
                </span>
              </div>
            </motion.div>

            {/* Premium Big Number */}
            <div className="overflow-hidden flex items-baseline h-[7rem] md:h-[10rem]">
              <motion.h1 
                className="text-8-xl md:text-[11rem] font-black tracking-tighter font-sans leading-none bg-gradient-to-b from-white to-zinc-800 bg-clip-text text-transparent"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {progress}
              </motion.h1>
              <span className="text-2xl md:text-4xl font-light text-brand-secondary ml-2">%</span>
            </div>

            <motion.p 
              className="text-xs font-mono text-zinc-400 mt-2 tracking-[0.25em] uppercase"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              {progress < 40 ? "Initializing environment..." : progress < 80 ? "Caching assets & animations..." : "Preparing dynamic interface..."}
            </motion.p>
          </div>

          {/* Bottom Bar Metrics */}
          <div className="w-full max-w-md mx-auto flex flex-col gap-2">
            <div className="w-full bg-zinc-900 h-[2px] rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
              <span>STATUS: BOOT_READY</span>
              <span>EST_SPEED: 1.2s</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
