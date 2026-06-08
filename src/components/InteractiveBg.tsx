import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function InteractiveBg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 50, stiffness: 300, mass: 1 };
  const spotlightX = useSpring(mouseX, springConfig);
  const spotlightY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate relative position to viewport/container
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full -z-10 bg-dark-bg overflow-hidden pointer-events-none"
    >
      {/* Spotlight following the mouse */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none opacity-30 blur-[130px] hidden md:block"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(168,85,247,0.08) 50%, rgba(0,0,0,0) 100%)",
          left: spotlightX,
          top: spotlightY,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Static Atmospheric Ambient Gradients */}
      {/* Indigo Glow Top Right */}
      <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-600/10 blur-[120px] animate-pulse-glow-one pointer-events-none" />
      
      {/* Purple Glow Middle Left */}
      <div className="absolute top-[40%] left-[-15%] w-[45vw] h-[45vw] rounded-full bg-purple-600/8 blur-[130px] animate-pulse-glow-two pointer-events-none" />
      
      {/* Accent Glow Bottom Right */}
      <div className="absolute bottom-[-10%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-indigo-500/6 blur-[110px] animate-pulse-glow-one pointer-events-none" />

      {/* Premium Sci-fi Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px"
        }}
      />

      {/* Floating Sparkles In Background (Dynamic Micro-Orbs) */}
      <div className="absolute inset-0 select-none">
        {[...Array(15)].map((_, i) => {
          const delay = i * 1.5;
          const left = `${(i * 7) % 100}%`;
          const top = `${(i * 11) % 100}%`;
          const size = `${(i % 3) + 2}px`;

          return (
            <motion.div
              key={i}
              className="absolute bg-white/40 rounded-full"
              style={{
                left,
                top,
                width: size,
                height: size,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.4, 1],
              }}
              transition={{
                duration: 6 + (i % 4),
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
