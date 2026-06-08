import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { testimonialsData } from "../data";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left slide, 1 for right slide

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const activeTestimonial = testimonialsData[activeIndex];

  // Framer motion variants for slide animations
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="py-24 px-6 relative overflow-hidden bg-[#050507]/40 border-t border-zinc-950">
      
      {/* Background decoration orbs */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-brand-primary/4 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-3 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full text-xs font-mono tracking-widest text-brand-secondary uppercase font-semibold"
          >
            06 . TESTIMONIALS
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white mt-1"
          >
            Client Success & Love
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm sm:text-base mt-2 max-w-lg mx-auto"
          >
            Don't take my word for it. Here is what leading startup founders, product managers, and directors say about our partnership outcomes.
          </motion.p>
        </div>

        {/* Carousel Framework */}
        <div className="relative glass-panel bg-gradient-to-b from-[#0e0e11] to-[#060608] border border-zinc-850/80 p-8 sm:p-14 rounded-3xl min-h-[360px] flex flex-col justify-between shadow-2xl">
          
          {/* Aesthetic Quotes graphics */}
          <div className="absolute top-6 left-6 text-zinc-800/40 pointer-events-none">
            <Quote className="w-16 h-16 stroke-[1.5]" />
          </div>

          <div className="relative overflow-hidden flex-grow flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="w-full flex flex-col items-center text-center gap-6"
              >
                {/* Gold Stars */}
                <div className="flex gap-1 justify-center text-amber-400">
                  {[...Array(activeTestimonial.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-amber-400 stroke-none" />
                  ))}
                </div>

                {/* Feedback Body */}
                <p className="text-zinc-150 text-base sm:text-xl font-medium leading-relaxed max-w-2xl font-sans italic">
                  "{activeTestimonial.feedback}"
                </p>

                {/* Author Metadata */}
                <div className="flex items-center gap-3.5 mt-4 text-left">
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full border border-zinc-800 object-cover shrink-0 bg-zinc-900"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-wide">
                      {activeTestimonial.name}
                    </h4>
                    <p className="text-xs text-zinc-400 font-mono">
                      {activeTestimonial.role} — <span className="text-brand-primary font-semibold">{activeTestimonial.company}</span>
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation controls layer */}
          <div className="border-t border-zinc-900/60 pt-6 mt-8 flex sm:flex-row flex-col gap-4 sm:justify-between items-center relative z-20">
            {/* Index Counter Indicator */}
            <span className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase">
              RECORDS: 0{activeIndex + 1} / 0{testimonialsData.length}
            </span>

            {/* Custom Carousel Navigation */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:bg-zinc-850 active:scale-95"
                title="Prev Client"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:bg-zinc-850 active:scale-95"
                title="Next Client"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

        {/* Decorative Brand Dots Indicator */}
        <div className="flex gap-2 justify-center mt-6">
          {testimonialsData.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > activeIndex ? 1 : -1);
                setActiveIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-350 cursor-pointer ${
                activeIndex === i ? "w-6 bg-brand-primary" : "w-1.5 bg-zinc-800 hover:bg-zinc-700"
              }`}
              title={`Testimonial ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
