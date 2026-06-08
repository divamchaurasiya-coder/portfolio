import { motion } from "motion/react";
import { benefitsData } from "../data";
import * as Icons from "lucide-react";

export default function WhyMe() {
  return (
    <section id="why-me" className="py-24 px-6 relative overflow-hidden bg-dark-bg">
      {/* Background accents */}
      <div className="absolute bottom-[10%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-brand-primary/4 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="w-8 h-[1px] bg-brand-accent" />
            <span className="text-xs font-mono tracking-widest text-brand-accent uppercase font-bold">
              05 . QUALITY GUARANTEES
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white"
          >
            Why Work With Me? <br />
            <span className="text-zinc-550">Exceptional Developer Service and Absolute Alignment</span>
          </motion.h2>
        </div>

        {/* Dynamic Benefit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {benefitsData.map((benefit, idx) => {
            const Icon = (Icons as any)[benefit.iconName] || Icons.HelpCircle;
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                className="group relative bg-[#0b0b0d] border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between overflow-hidden hover:border-zinc-800 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Floating ambient corner light */}
                <div className={`absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br ${benefit.colorClass} opacity-5 group-hover:opacity-15 rounded-full blur-xl transition-opacity duration-500 pointer-events-none`} />

                <div>
                  {/* Icon Node */}
                  <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-900 group-hover:border-zinc-700/60 flex items-center justify-center text-zinc-400 group-hover:text-white transition-all duration-300 mb-6 relative">
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 font-sans group-hover:text-brand-secondary transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-zinc-450 text-xs sm:text-sm leading-relaxed mb-6">
                    {benefit.description}
                  </p>
                </div>

                {/* Card index visual stamp */}
                <div className="border-t border-zinc-900/60 pt-4 mt-auto flex items-center justify-between text-[10px] font-mono text-zinc-600">
                  <span>METRIC_OK</span>
                  <span>[ 0{benefit.id} ]</span>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
