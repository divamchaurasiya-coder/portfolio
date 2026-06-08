export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  link: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  company: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number; icon: string }[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  feedback: string;
  rating: number;
  avatar: string;
}

export interface Benefit {
  id: number;
  title: string;
  description: string;
  iconName: string;
  colorClass: string;
}

export const servicesData: Service[] = [
  {
    id: 1,
    title: "Business Websites",
    description: "High-performance, credibility-building web platforms tailored to tell your story and drive B2B/B2C leads.",
    iconName: "Briefcase",
    features: ["Sub-second indexing", "Lead capture logic", "Content management integration"]
  },
  {
    id: 2,
    title: "Landing Pages",
    description: "Ultra-focused, standard-setting sales funnels built defensively around conversion psychology principles.",
    iconName: "Layers",
    features: ["A/B test ready", "Clear visual hierarchies", "Optimized forms"]
  },
  {
    id: 3,
    title: "E-commerce Stores",
    description: "Interactive shop experiences powered by ultra-fast interfaces, friction-free checkouts, and custom payment gateways.",
    iconName: "ShoppingCart",
    features: ["Stripe & Shopify options", "Dynamic cart updates", "Super-simple inventory UX"]
  },
  {
    id: 4,
    title: "Website Redesign",
    description: "Replacing outdated structures with brand-aligned masterpieces that instantly re-engage lost target audiences.",
    iconName: "Sparkles",
    features: ["Full SEO URL preservation", "Updated brand guidelines", "Mobile-optimized layouts"]
  },
  {
    id: 5,
    title: "UI/UX Design",
    description: "Fidelity wireframes and production-ready designs with responsive screen layouts and micro-interactions.",
    iconName: "Paintbrush",
    features: ["Figma prototypes", "User journey mapping", "Custom vector assets"]
  },
  {
    id: 6,
    title: "SEO Optimization",
    description: "Comprehensive audits, technical keyword architecture, structure mapping, and ranking strategy schemas.",
    iconName: "Search",
    features: ["JSON-LD schema setup", "Speed optimization score Audit", "Keyword clustering"]
  },
  {
    id: 7,
    title: "Website Maintenance",
    description: "Proactive version updates, security patches, daily backups, and ongoing support for full peace of mind.",
    iconName: "Wrench",
    features: ["24/7 uptime monitoring", "Monthly health audits", "Speed & security tuning"]
  },
  {
    id: 8,
    title: "Custom Web Applications",
    description: "Dynamic full-stack systems engineered dynamically to solve complex real-world operational problems.",
    iconName: "Code2",
    features: ["Serverless backends", "Real-time state channels", "Secure APIs"]
  }
];

export const featuredProjects: Project[] = [
  {
    id: 1,
    title: "Aura - Luxury Real Estate Platform",
    category: "Web Application / Design",
    description: "Next-generation property showcases utilizing immersive dynamic animations and rapid localized page loads.",
    longDescription: "A high-end platform built for elite real estate markets, integrating fully responsive filter maps, immersive video hero stages, and customizable dynamic brochures.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    tech: ["NextJS", "Framer Motion", "Tailwind CSS", "Mapbox"],
    metrics: [
      { label: "Conversion Rate", value: "+182%" },
      { label: "Page Speed Score", value: "99/100" },
      { label: "Time on Site", value: "4m 12s" }
    ],
    link: "https://aura-realestate.vercel.app"
  },
  {
    id: 2,
    title: "Vortex - SaaS Financial Analytics Hub",
    category: "Full-Stack Development / Dashboard",
    description: "A fast financial metrics workspace processing live telemetry with dynamic, high-fidelity chart matrices.",
    longDescription: "An interactive workspace for SaaS metrics calculation, featuring high-fidelity responsive charts, secure API sync pipelines, and fully custom export templates for team sharing.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    tech: ["React", "TypeScript", "D3.js / Recharts", "TailwindCSS"],
    metrics: [
      { label: "Load Time", value: "0.9s" },
      { label: "Active Daily Users", value: "14K+" },
      { label: "B2B Sales Growth", value: "+45%" }
    ],
    link: "https://vortex-analytics.dev"
  },
  {
    id: 3,
    title: "Solace - Sustainable E-Commerce Store",
    category: "E-Commerce / Custom Theme",
    description: "A completely custom checkout journey optimized for organic brands with rich visual storytelling nodes.",
    longDescription: "A minimalist lifestyle shop designed to emphasize tactile, responsive product catalog animations and zero-friction credit flow interactions to drive conversions.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    tech: ["NextJS", "TailwindCSS", "Stripe API", "GraphQL"],
    metrics: [
      { label: "Add-to-cart rate", value: "8.4%" },
      { label: "Mobile Conversions", value: "+210%" },
      { label: "Aver. Order Value", value: "+34%" }
    ],
    link: "https://solace-organic.store"
  }
];

export const timelineExperience: TimelineEvent[] = [
  {
    year: "2024 - Present",
    title: "Lead Independent Developer",
    company: "Freelance",
    description: "Partnering directly with fast-growing Tech Startups and Agencies globally, building award-winning web platforms focused defensive core SEO, performance, and UI excellence."
  },
  {
    year: "2022 - 2024",
    title: "Senior Front-End Architecture Engineer",
    company: "Apex Studio Agency",
    description: "Led development of 40+ client portals, standardizing speed improvements that averaged a 45% uplift in user retention rates and loading speeds."
  },
  {
    year: "2020 - 2022",
    title: "Full-Stack Web Architect",
    company: "Hyperion Labs",
    description: "Created rich interactive SaaS dash setups, custom database pipelines, and high-quality e-commerce backbones using standard security schemas."
  }
];

export const skillsData: SkillGroup[] = [
  {
    category: "Front-End Excellence",
    skills: [
      { name: "Next.js / React 19", level: 95, icon: "React" },
      { name: "TypeScript", level: 90, icon: "TS" },
      { name: "Tailwind CSS & SASS", level: 98, icon: "Tailwind" },
      { name: "Framer Motion", level: 92, icon: "Motion" }
    ]
  },
  {
    category: "Backend & Data",
    skills: [
      { name: "Node.js / Express", level: 85, icon: "Node" },
      { name: "PostgreSQL / Prisma", level: 80, icon: "SQL" },
      { name: "RESTful & GraphQL APIs", level: 88, icon: "API" },
      { name: "Serverless Edge Functions", level: 85, icon: "Edge" }
    ]
  },
  {
    category: "Creative & Optimization",
    skills: [
      { name: "UI/UX Design (Figma)", level: 85, icon: "Figma" },
      { name: "SEO Optimization", level: 95, icon: "SEO" },
      { name: "Web Performance Tuner", level: 98, icon: "Speed" },
      { name: "A/B Testing & analytics", level: 90, icon: "Chart" }
    ]
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "VP of Product",
    company: "ScribeAI Inc.",
    feedback: "Working with Parth was an absolute game changer. He completely rebuilt our marketing workspace using Next.js. Our organic traffic grew by 80% because our search presence rose instantly with the insane loading speed improvements.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Marcus Thorne",
    role: "Founder & Creative Director",
    company: "Studio Bloom",
    feedback: "Parth approaches frontend coding like an artist. He translated our design details into flawlessly responsive, staggered interactions that blow clients away. He's incredibly organized, communicative, and lightning fast.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Marketing Director",
    company: "Kira Cosmetics",
    feedback: "Our checkout conversion rate climbed from 2.1% to 5.4% the week we launched the new e-commerce build Parth designed. He streamlined every step in the purchase path. A true professional through and through.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  }
];

export const benefitsData: Benefit[] = [
  {
    id: 1,
    title: "5+ Years Experience",
    description: "Deep, hands-on knowledge in code standards and conversions, keeping you secure from standard architectural traps.",
    iconName: "Award",
    colorClass: "from-purple-500 to-indigo-500"
  },
  {
    id: 2,
    title: "Mobile-First Development",
    description: "Delivering fully fluid interface controls perfectly adjusted to smaller phone formats, without performance compromises.",
    iconName: "Smartphone",
    colorClass: "from-cyan-500 to-blue-500"
  },
  {
    id: 3,
    title: "SEO-Friendly Websites",
    description: "Built-in structured metadata schemas, semantic elements, and clean indexing setups that pull in organic traffic.",
    iconName: "Search",
    colorClass: "from-emerald-500 to-teal-500"
  },
  {
    id: 4,
    title: "Fast Delivery",
    description: "Sprints optimized surrounding fast production milestones, maintaining meticulous QA without sliding schedules.",
    iconName: "Zap",
    colorClass: "from-pink-500 to-rose-500"
  },
  {
    id: 5,
    title: "Ongoing Support",
    description: "Post-launch technical reviews, version updates, performance diagnostics, and advice to let your brand grow sustainably.",
    iconName: "Headphones",
    colorClass: "from-amber-500 to-orange-500"
  }
];
