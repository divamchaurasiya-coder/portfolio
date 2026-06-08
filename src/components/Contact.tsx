import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, CheckCircle, Github, MessageSquare, Briefcase, HelpCircle, ArrowRight } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Business Website",
    budget: "$3k - $5k",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return; // Quick guarding
    }

    setIsSubmitting(true);

    // Simulated premium transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1400);
  };

  const formBudgets = ["Under $3k", "$3k - $5k", "$5k - $10k", "$10k+"];
  const projectTypes = ["Business Website", "Landing Page", "E-commerce Store", "Custom Web Application", "Website Redesign", "UI/UX Design"];

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-dark-bg border-t border-zinc-950">
      {/* Background spotlights */}
      <div className="absolute bottom-[-10%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-brand-secondary/4 blur-[130px] pointer-events-none animate-pulse-glow-one" />
      <div className="absolute top-[20%] right-[-15%] w-[35vw] h-[35vw] rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none animate-pulse-glow-two" />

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
              07 . SECURE CONNECTION
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white"
          >
            Let’s Build Something <br />
            <span className="text-zinc-500">Unforgettable Together</span>
          </motion.h2>
        </div>

        {/* Action column split grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Direct email highlights (Takes 5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Visual Pitch card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-bold text-white mb-4">
                What Happens Next?
              </h3>
              
              {/* Timeline list of steps */}
              <div className="flex flex-col gap-5">
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono text-[11px] font-bold text-brand-secondary shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-white">Project Discovery</h5>
                    <p className="text-xs text-zinc-405 leading-relaxed mt-0.5">We'll examine your product brief, goals, timelines, and target demographics.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono text-[11px] font-bold text-brand-secondary shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-white">Proposal & Architecture</h5>
                    <p className="text-xs text-zinc-405 leading-relaxed mt-0.5">I will draft a localized, custom technical outline specifying sections, metrics, and fees.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono text-[11px] font-bold text-brand-secondary shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-white">Development & Launch</h5>
                    <p className="text-xs text-zinc-405 leading-relaxed mt-0.5">Weekly sprints with continuous demo staging, full optimization testing, and production deploy help.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Direct Channel Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="mailto:parthgv2@gmail.com"
                className="p-6 rounded-2xl bg-[#0b0b0d] border border-zinc-900 hover:border-brand-primary/40 flex flex-col justify-between group transition-all"
              >
                <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary w-fit mb-6">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block mb-1">Send a direct Email</span>
                  <span className="text-xs font-bold text-white group-hover:text-brand-primary transition-colors">parthgv2@gmail.com</span>
                </div>
              </a>

              <div className="p-6 rounded-2xl bg-[#0b0b0d] border border-zinc-900 flex flex-col justify-between group">
                <div className="p-3 bg-brand-secondary/10 rounded-xl text-brand-secondary w-fit mb-6">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block mb-1">Standard SLA Response</span>
                  <span className="text-xs font-bold text-white">Under 24 Hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Dynamic Contact Form (Takes 7 columns) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl relative overflow-hidden border border-zinc-850 bg-gradient-to-br from-[#0e0e11] to-[#040406]">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-6"
                  >
                    {/* Horizontal split input fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest pl-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Parth Garg"
                          className="w-full bg-zinc-950/80 border border-zinc-900 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest pl-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="client@yourbrand.com"
                          className="w-full bg-zinc-950/80 border border-zinc-900 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Double segmented selectors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest pl-1">
                          Project Type
                        </label>
                        <select
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full bg-zinc-950/80 border border-zinc-900 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm text-zinc-100 outline-none transition-all appearance-none cursor-pointer"
                        >
                          {projectTypes.map((type) => (
                            <option key={type} value={type} className="bg-[#0b0b0d] text-zinc-100">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest pl-1">
                          Estimated Budget
                        </label>
                        <div className="grid grid-cols-2 min-[480px]:grid-cols-4 gap-2">
                          {formBudgets.map((bud) => {
                            const active = formData.budget === bud;
                            return (
                              <button
                                key={bud}
                                type="button"
                                onClick={() => setFormData({ ...formData, budget: bud })}
                                className={`py-3 rounded-xl border text-[10px] font-bold transition-all font-mono uppercase cursor-pointer ${
                                  active
                                    ? "bg-brand-secondary border-brand-secondary text-[#030303] shadow-md shadow-brand-secondary/15"
                                    : "bg-zinc-950/80 border-zinc-900 text-zinc-400 hover:text-white"
                                }`}
                              >
                                {bud.replace(" ","")}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Message Details text-area */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest pl-1">
                        Project Brief Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your goals, desired target audience, speed bottlenecks, or layout metrics in a short message..."
                        className="w-full bg-zinc-950/80 border border-zinc-900 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-650 outline-none transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-primary text-white font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 mt-2 cursor-pointer shadow-lg hover:shadow-brand-primary/10 hover:scale-[1.01] transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Establishing Link...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Encryption Telegram</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="flex flex-col items-center text-center p-8 gap-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-550/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-extrabold text-white">Transmission Secured!</h4>
                      <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
                        Thank you, <strong className="text-white">{formData.name}</strong>. Your project brief has been logged directly on my queue. I will review your estimated project budget ({formData.budget}) and get back to you with the strategy template in less than 24 hours.
                      </p>
                    </div>

                    <div className="border-t border-zinc-900 pt-6 w-full flex justify-center mt-3">
                      <button
                        onClick={() => {
                          setFormData({ name: "", email: "", projectType: "Business Website", budget: "$3k - $5k", message: "" });
                          setIsSubmitted(false);
                        }}
                        className="text-xs font-mono text-zinc-500 hover:text-white uppercase transition-colors"
                      >
                        ← Launch another Transmission
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Dynamic Footer Area */}
        <div className="border-t border-zinc-900 mt-24 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            <span>© 2026 Parth Garg. Designed defensively for Conversion & Performance.</span>
          </div>
          <div className="flex gap-4">
            <span className="text-zinc-650">Built via React + Lucide</span>
            <span>·</span>
            <span className="text-brand-secondary">Status: Online & Booking</span>
          </div>
        </div>

      </div>
    </section>
  );
}
