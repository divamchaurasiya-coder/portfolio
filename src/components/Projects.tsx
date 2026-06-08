import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { featuredProjects, Project } from "../data";
import { ArrowUpRight, CheckCircle2, ChevronRight, X, ExternalLink, Activity } from "lucide-react";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden bg-dark-bg">
      {/* Visual background atmospheric elements */}
      <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-brand-accent/5 blur-[130px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              className="flex items-center gap-2 mb-3"
            >
              <div className="w-8 h-[1px] bg-brand-accent" />
              <span className="text-xs font-mono tracking-widest text-brand-accent uppercase font-bold">
                03 . LANDMARK CASE STUDIES
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white"
            >
              High-Fidelity Projects <br />
              <span className="text-zinc-500">Delivering Exceptional Business Value</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.2 }}
            className="max-w-sm text-zinc-400 text-sm leading-relaxed"
          >
            A curated showcase of applications engineered defensively around speed performance, UX fidelity, and outstanding conversion metric growth.
          </motion.p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between bg-[#0b0b0d] border border-zinc-900 rounded-3xl overflow-hidden hover:border-brand-primary/30 transition-all duration-500"
            >
              {/* Card visual wrapper */}
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                {/* Overlay layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-60 z-10" />
                <div className="absolute inset-0 bg-brand-primary/10 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-550 z-10" />
                
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Styled Category Capsule */}
                <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-black/75 backdrop-blur-md border border-white/10 text-brand-secondary font-semibold">
                  {project.category}
                </span>

                {/* Outcomes hover highlights panel */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-center bg-black/60 backdrop-blur-md border border-white/5 p-3 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-305 translate-y-3 group-hover:translate-y-0">
                  <span className="text-[10px] font-mono tracking-wider font-semibold text-zinc-300 uppercase flex items-center gap-1">
                    <Activity className="w-3" /> Growth Outcomes:
                  </span>
                  <span className="text-xs font-bold text-emerald-400 font-sans">
                    {project.metrics[0].value}
                  </span>
                </div>
              </div>

              {/* Text content details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-brand-secondary transition-colors duration-400 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Technologies used & Action trigger row */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="text-[10px] font-mono bg-zinc-950 border border-zinc-900 text-zinc-400 px-2.5 py-1 rounded-md"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Dynamic Action items */}
                  <div className="flex items-center justify-between border-t border-zinc-900/60 pt-5 mt-auto">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1 group/btn cursor-pointer"
                    >
                      <span>Read Case Study</span>
                      <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 duration-200" />
                    </button>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-brand-primary border border-zinc-800 hover:border-brand-primary text-zinc-300 hover:text-white flex items-center justify-center transition-all duration-300 transform hover:scale-105"
                      title="Live Preview"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Modal Panel Container */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-[1010] flex items-center justify-center p-4">
              
              {/* Black backdrop layer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/85 backdrop-blur-md"
              />

              {/* Central modal contents */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-4xl bg-[#0b0b0d] border border-zinc-850 rounded-3xl overflow-hidden max-h-[90vh] flex flex-col shadow-3-xl"
              >
                {/* Close Button element */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 border border-white/5 hover:border-white/20 text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Scrollable contents box */}
                <div className="overflow-y-auto p-6 sm:p-10 flex flex-col gap-8">
                  
                  {/* Top Image Grid Overlay */}
                  <div className="relative aspect-[16/10] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-900">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent opacity-85" />
                    <span className="absolute bottom-4 left-4 z-20 px-4 py-1.5 rounded-full text-xs font-mono uppercase bg-black/70 backdrop-blur-md border border-white/10 text-brand-secondary">
                      {selectedProject.category}
                    </span>
                  </div>

                  {/* Header Titles */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                      {selectedProject.title}
                    </h3>
                    <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Metrics Row Columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-zinc-900 py-6 my-2 bg-zinc-950/40 px-6 rounded-2xl">
                    {selectedProject.metrics.map((met) => (
                      <div key={met.label} className="flex flex-col items-center sm:items-start text-center sm:text-left gap-1">
                        <span className="text-[10px] font-mono tracking-widest text-brand-secondary uppercase font-bold">
                          {met.label}
                        </span>
                        <span className="text-2xl sm:text-3xl font-extrabold text-white">
                          {met.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Technical & Preview footer items */}
                  <div className="flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between">
                    <div>
                      <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
                        Technologies Leveraged
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((term) => (
                          <span
                            key={term}
                            className="text-xs font-mono bg-zinc-900 text-zinc-300 px-3 py-1 rounded-lg border border-zinc-800"
                          >
                            {term}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:self-end px-6 py-3 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary font-bold text-xs tracking-wider uppercase text-white flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20 hover:scale-[1.03] transition-all cursor-pointer"
                    >
                      <span>Launch Live Site</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                </div>

              </motion.div>

            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
