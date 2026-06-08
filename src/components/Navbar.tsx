import { useState, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onContactClick: () => void;
}

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Why Me", href: "#why-me" },
  { label: "Client Love", href: "#testimonials" },
];

export default function Navbar({ onContactClick }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Framer Motion Scroll Progress Indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Handle transparent to dense transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer to trace which section is visible
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px", // Focus in center
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (id) setActiveSection(id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ["hero", "about", "services", "projects", "tech", "why-me", "testimonials", "contact"];
    
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar at the top of viewport */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent transform-origin-0 z-[1000]"
        style={{ scaleX }}
      />

      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
          scrolled 
            ? "py-4 bg-[#030303]/75 backdrop-blur-md border-b border-zinc-850/60" 
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a 
            href="#hero" 
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="flex items-center gap-2.5 font-sans group relative focus:outline-none"
          >
            <div className="relative w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:border-brand-primary/50 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-brand-secondary/10" />
              <span className="text-sm font-black tracking-tighter text-white">PG</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-white group-hover:text-brand-secondary transition-colors">
                Parth Garg
              </span>
              <span className="text-[10px] font-mono tracking-widest text-brand-primary uppercase">
                Freelance Web Dev
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 p-1 bg-zinc-950/60 border border-zinc-900 rounded-full backdrop-blur-md">
            {navLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 focus:outline-none ${
                    active 
                      ? "text-white font-semibold" 
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {active && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-zinc-900 border border-zinc-805 rounded-full shadow-[inset_0_1px_3px_rgba(255,255,255,0.05)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Contact Trigger Action */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onContactClick}
              className="group relative px-5 py-2 rounded-full overflow-hidden text-xs font-semibold tracking-wider text-white border border-brand-primary flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-brand-primary/40 focus:ring-offset-2 focus:ring-offset-dark-bg cursor-pointer"
            >
              {/* Button bg accent overlay */}
              <div className="absolute inset-0 bg-brand-primary transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out -z-10" />
              <span>Let's Build</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Mobile Hamburg Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 focus:outline-none hover:text-white transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Slide-in Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-x-0 top-20 mx-4 max-w-lg md:mx-auto p-6 rounded-3xl bg-zinc-950/95 border border-zinc-850/60 backdrop-blur-xl z-[90] shadow-2-xl flex flex-col gap-6 lg:hidden"
          >
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase px-3">
                Main Directory
              </span>
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = activeSection === link.href.slice(1);
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-all ${
                        active 
                          ? "bg-zinc-900 text-brand-secondary border-l-2 border-brand-secondary font-semibold" 
                          : "text-zinc-400 hover:text-white hover:bg-zinc-900/40"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] font-mono opacity-40">
                        {link.href}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Custom Interactive Line */}
            <div className="h-[1px] bg-zinc-900" />

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between px-3">
                <span className="text-xs text-zinc-400">Available immediately:</span>
                <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Full-stack Q3 Slots
                </span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary font-bold text-xs tracking-widest text-white uppercase text-center flex items-center justify-center gap-2"
              >
                <span>Hire Parth Garg</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
