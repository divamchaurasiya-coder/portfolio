import { useState } from "react";
import { motion } from "motion/react";
import { timelineExperience, skillsData, SkillGroup } from "../data";
import { User, Briefcase, Award, Sparkles, CheckCircle2 } from "lucide-react";

export default function About() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden border-t border-zinc-950">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              className="flex items-center gap-2 mb-3"
            >
              <div className="w-8 h-[1px] bg-brand-primary" />
              <span className="text-xs font-mono tracking-widest text-brand-primary uppercase font-bold">
                01 . BIOGRAPHY
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white"
            >
              The Developer Behind <br />
              <span className="text-zinc-400">High-Converting Digital Products</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.2 }}
            className="max-w-md text-zinc-400 text-sm sm:text-base leading-relaxed"
          >
            I combine technical execution with conversion-focused UX to build fast, beautiful websites that act as powerful growth engines.
          </motion.p>
        </div>

        {/* Major Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: story section */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-3xl relative overflow-hidden"
            >
              {/* Abstract subtle card gradient and graphics */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-brand-secondary" /> My Story
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                Hey, I'm <strong className="text-white">Parth Garg</strong>. I started my freelancing tenure five years ago with a single core mission: to stop businesses from using basic templates and start giving them highly optimized bespoke products.
              </p>
              <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                To me, a website is not just code written on local sandboxes. It is the virtual storefront of modern ventures—a direct translation of your business’s credibility, layout flow, and ultimate profitability.
              </p>
              <p className="text-zinc-300 text-sm leading-relaxed">
                By mastering frameworks like Next.js and applying state-of-the-art layout science, I help startups, agencies, and businesses capture more leads, boost sales index, and secure high-intent customers effortlessly.
              </p>
            </motion.div>

            {/* Micro highlights badge row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 flex items-center gap-3">
                <div className="p-3.5 bg-brand-primary/10 rounded-xl text-brand-primary">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Awwwards</h4>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">Inspirational Quality</p>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 flex items-center gap-3">
                <div className="p-3.5 bg-brand-secondary/10 rounded-xl text-brand-secondary">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Full-Stack</h4>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">Next-Level Control</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Experience Timeline & Skills Grid */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            
            {/* Timeline Area */}
            <div>
              <h3 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-6 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-brand-accent animate-pulse" /> 5+ Years Journey & Experience
              </h3>
              <div className="relative border-l border-zinc-800 pl-6 flex flex-col gap-8">
                {timelineExperience.map((item, index) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="relative group"
                  >
                    {/* Circle indicators on line */}
                    <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-zinc-950 border-2 border-brand-primary group-hover:border-brand-secondary group-hover:scale-110 transition-all shadow-[0_0_10px_rgba(168,85,247,0.4)]" />
                    
                    <span className="text-xs font-mono font-bold text-brand-secondary bg-brand-secondary/10 px-2.5 py-0.5 rounded-full">
                      {item.year}
                    </span>
                    <h4 className="text-lg font-bold text-white mt-2 group-hover:text-brand-primary transition-colors">
                      {item.title}
                    </h4>
                    <span className="text-xs font-mono text-zinc-500 uppercase">{item.company}</span>
                    <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Custom Interactive Skill Matrix */}
            <div className="border-t border-zinc-900 pt-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Skill Frameworks</span>
                <div className="flex flex-wrap gap-2">
                  {skillsData.map((group, index) => (
                    <button
                      key={group.category}
                      onClick={() => setActiveCategory(index)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all border focus:outline-none cursor-pointer ${
                        activeCategory === index
                          ? "bg-brand-primary border-brand-primary text-white shadow-lg shadow-brand-primary/20"
                          : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {group.category.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skill Bars */}
              <motion.div 
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {skillsData[activeCategory].skills.map((skill) => (
                  <div key={skill.name} className="p-4 bg-zinc-950 border border-zinc-900/60 rounded-2xl flex flex-col gap-2 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-secondary/40 group-hover:bg-brand-secondary transition-colors" />
                    <div className="flex justify-between items-center text-sm font-semibold pl-2">
                      <span className="text-zinc-100 flex items-center gap-1.5 font-mono text-xs">
                        {skill.name}
                      </span>
                      <span className="text-xs text-brand-secondary font-mono">{skill.level}%</span>
                    </div>
                    {/* Visual Progress Line */}
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden pl-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
