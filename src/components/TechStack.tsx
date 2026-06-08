import { motion } from "motion/react";
import { Cpu, Globe, Zap, Shield, Search, Sparkles } from "lucide-react";

interface TechItem {
  name: string;
  category: string;
  description: string;
  level: string;
  colorClass: string;
}

const supportingTech: TechItem[] = [
  {
    name: "React 19",
    category: "View Framework",
    description: "Component modularity, server action models, and fluid states.",
    level: "Expertise: Master",
    colorClass: "from-blue-500/20 to-cyan-500/10 border-blue-500/30 text-blue-400"
  },
  {
    name: "TypeScript",
    category: "Strict Scripting",
    description: "Robust type safety, compile-time error catching, and pure scalability.",
    level: "Expertise: Advanced",
    colorClass: "from-sky-500/20 to-blue-600/10 border-sky-400/30 text-sky-400"
  },
  {
    name: "Tailwind CSS",
    category: "Utility Engine",
    description: "Bespoke semantic grids, responsive styles, and zero performance bloat.",
    level: "Expertise: Virtuoso",
    colorClass: "from-cyan-500/20 to-teal-500/10 border-cyan-400/30 text-cyan-400"
  },
  {
    name: "Framer Motion",
    category: "Orchestration",
    description: "Frictionless layout morphs, scroll indicators, and page triggers.",
    level: "Expertise: Advanced",
    colorClass: "from-purple-500/20 to-pink-550/10 border-purple-500/30 text-purple-400"
  },
  {
    name: "Stripe Integrations",
    category: "Payments Backbone",
    description: "Frictionless customer checkouts, secure billing systems, and subscription metrics.",
    level: "Expertise: Certified",
    colorClass: "from-indigo-500/20 to-purple-650/10 border-indigo-500/30 text-indigo-400"
  },
  {
    name: "PostgreSQL & Prisma",
    category: "Database Layers",
    description: "Strict relational structures, optimized queries, and fast connection pools.",
    level: "Expertise: Proficient",
    colorClass: "from-emerald-500/20 to-green-600/10 border-green-500/30 text-emerald-400"
  }
];

export default function TechStack() {
  return (
    <section id="tech" className="py-24 px-6 relative overflow-hidden bg-[#050507]/40 border-t border-zinc-950">
      
      {/* Background radial overlays */}
      <div className="absolute top-[50%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-brand-secondary/4 blur-[120px] pointer-events-none animate-pulse-glow-two" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Headline */}
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="w-8 h-[1px] bg-brand-primary" />
            <span className="text-xs font-mono tracking-widest text-brand-primary uppercase font-bold">
              04 . BLUEPRINT STACKS
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white"
          >
            SaaS-Standard Technologies <br />
            <span className="text-zinc-500">Delivering Blazing Speed & Maximum Performance</span>
          </motion.h2>
        </div>

        {/* Master Bento Grid Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Elite Featured Next.js Block (Takes 5 columns) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-panel p-8 sm:p-10 rounded-3xl relative flex flex-col justify-between overflow-hidden border border-zinc-800/80 bg-gradient-to-b from-[#0e0e11] to-[#050507]"
          >
            {/* Visual background brand accents */}
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-primary/15 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative">
              {/* Highlight badge chip */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-950/40 border border-indigo-800/30 text-brand-secondary font-mono text-[10px] uppercase font-bold mb-8">
                <Sparkles className="w-3.5 h-3.5" /> Cornerstone Technology
              </div>

              {/* NextJS logo representation */}
              <h3 className="text-4xl sm:text-5xl font-black text-white tracking-tighter mb-4 flex items-baseline gap-2">
                Next.js <span className="text-brand-primary text-xs font-mono tracking-wider font-semibold">Primary</span>
              </h3>
              
              <p className="text-zinc-350 text-sm sm:text-base leading-relaxed mb-6">
                Next.js stands as our foundational architecture stack. For modern brands, there is nothing that competes. It allows us to deliver fully integrated server/client platforms, server components, and pre-rendered edge routes.
              </p>

              {/* Core Next.JS Advantages bullet point chips */}
              <div className="flex flex-col gap-3.5 mb-10">
                <div className="flex items-start gap-2.5">
                  <div className="p-1 bg-brand-primary/10 rounded-lg text-brand-primary mt-0.5">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Server Components (RSC)</h5>
                    <p className="text-[11px] text-zinc-400">Loads zero javascript on client components unless specified.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="p-1 bg-brand-secondary/10 rounded-lg text-brand-secondary mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Sub-Second Response</h5>
                    <p className="text-[11px] text-zinc-405">Incremental Static Regeneration keeps metrics fast globally.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="p-1 bg-[#fb7185]/10 rounded-lg text-[#fb7185] mt-0.5">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Inherent SEO Dominance</h5>
                    <p className="text-[11px] text-zinc-405">Native customizable metadata tags and clean indexing hierarchies.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick status bar */}
            <div className="border-t border-zinc-900 pt-6 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>RSC & DEPLOY_READY</span>
              <span className="text-brand-secondary">Core Platform v15</span>
            </div>
          </motion.div>

          {/* Grid of other technologies (Takes 7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            {supportingTech.map((tech, tIdx) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: tIdx * 0.1 }}
                className={`glass-panel p-6 rounded-3xl flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 hover:border-zinc-700 bg-gradient-to-br ${tech.colorClass} border`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
                      {tech.category}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500 font-medium">
                      {tech.level}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white mb-2 leading-snug group-hover:text-white transition-colors">
                    {tech.name}
                  </h4>
                  
                  <p className="text-zinc-350 text-xs sm:text-sm leading-relaxed">
                    {tech.description}
                  </p>
                </div>

                {/* Aesthetic connector indicator */}
                <div className="border-t border-zinc-900/60 pt-4 mt-6 flex justify-end">
                  <span className="text-[10px] font-mono text-zinc-500 group-hover:text-brand-secondary transition-colors uppercase">
                    Core Configured
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
