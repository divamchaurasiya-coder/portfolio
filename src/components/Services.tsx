import { motion } from "motion/react";
import { servicesData } from "../data";
import * as Icons from "lucide-react";
import { Check } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden bg-[#050507]/40">
      
      {/* Background soft ambient glowing orb */}
      <div className="absolute top-[30%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-5%] w-[30vw] h-[30vw] rounded-full bg-brand-secondary/4 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="w-8 h-[1px] bg-brand-secondary" />
            <span className="text-xs font-mono tracking-widest text-brand-secondary uppercase font-bold">
              02 . EXPERTISE & OFFERS
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white"
          >
            Tactical Web Engineering <br />
            <span className="text-zinc-500">Built Exclusively to Convert</span>
          </motion.h2>
        </div>

        {/* Services Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {servicesData.map((svc, idx) => {
            // Dynamic Lucide glyphtracker lookup
            const Icon = (Icons as any)[svc.iconName] || Icons.Bolt;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: "easeOut" }}
                className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 relative"
              >
                {/* Visual Accent Top Bar */}
                <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-brand-secondary/30 to-transparent group-hover:via-brand-primary duration-500" />
                
                <div>
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 mb-6 group-hover:text-white group-hover:bg-brand-primary/10 group-hover:border-brand-primary/40 transition-all duration-300 shadow-md">
                    <Icon className="w-5 h-5 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
                  </div>

                  {/* Header Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-secondary transition-colors duration-300 flex items-center gap-1.5 font-sans">
                    {svc.title}
                  </h3>

                  {/* Body description */}
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {svc.description}
                  </p>
                </div>

                {/* Checked Bullet Points */}
                <div className="border-t border-zinc-900/60 pt-5 mt-auto flex flex-col gap-2.5">
                  {svc.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs">
                      <div className="w-3.5 h-3.5 rounded-full bg-brand-secondary/10 flex items-center justify-center text-brand-secondary shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="text-zinc-300 font-medium font-sans">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
