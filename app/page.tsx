"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin, ChevronRight, ArrowRight } from "lucide-react";
import Image from "next/image";

// ─── DESIGN SYSTEM ──────────────────────────────────────
const colors = {
  background: "#FAF8F5",
  surface: "#FFFFFF",
  primary: "#1A1814",      // Deep charcoal
  accent: "#B8955A",       // Warm gold
  accentLight: "#D4AF77",  // Light gold
  text: "#2C2922",         // Rich dark
  textMuted: "#8A8480",    // Warm gray
  border: "rgba(184,149,90,0.15)",
};

const easing = {
  smooth: [0.22, 1, 0.36, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
  luxury: [0.16, 1, 0.3, 1],
};

// ─── DATA ───────────────────────────────────────────────
const projects = [
  {
    id: "01",
    name: "Firebeat",
    category: "E-Commerce",
    year: "2024",
    description: "A fully functional e-commerce platform for mobile accessories with seamless payment integration.",
    url: "https://www.firebeat.in",
    tech: ["Next.js", "Node.js", "MongoDB", "Stripe"],
  },
  {
    id: "02",
    name: "TalentMiner",
    category: "SaaS Platform",
    year: "2024",
    description: "End-to-end recruitment platform connecting employers with talent via real-time WebSockets.",
    url: "https://talentminer.in",
    tech: ["React", "WebSockets", "Node.js", "MongoDB"],
  },
  {
    id: "03",
    name: "RN Associates",
    category: "Immersive Portfolio",
    year: "2023",
    description: "Interior design firm showcase featuring Virtual Reality elements and 3D configurators.",
    url: "https://rn-associate.vercel.app",
    tech: ["Next.js", "Three.js", "Framer Motion"],
  },
  {
    id: "04",
    name: "MFPL",
    category: "B2B Corporate",
    year: "2023",
    description: "White-label cosmetic manufacturer with automated inquiry workflows.",
    url: "https://www.medicosmoformulations.com",
    tech: ["Next.js", "SendGrid", "MongoDB"],
  },
  {
    id: "05",
    name: "Greens Media",
    category: "Digital Agency",
    year: "2023",
    description: "Marketing agency with dynamic service showcases and lead generation.",
    url: "https://www.greensmedia.co.in",
    tech: ["Next.js", "SMTP", "Tailwind"],
  },
  {
    id: "06",
    name: "Ideal Group",
    category: "Real Estate",
    year: "2022",
    description: "Corporate real estate platform with project galleries and team profiles.",
    url: "https://www.idealgroupofcompanies.in",
    tech: ["React", "Node.js", "MongoDB"],
  },
];

const skills = [
  { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "REST APIs", "WebSocket", "GraphQL"] },
  { category: "Database", items: ["MongoDB", "PostgreSQL", "Redis", "Appwrite"] },
  { category: "E-Commerce", items: ["Shopify", "Stripe", "Payment Gateways", "Cart Systems"] },
];

// ─── PRELOADER ───────────────────────────────────────────
function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 30;
      });
    }, 200);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: colors.background }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: easing.smooth }}
    >
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-6xl md:text-8xl mb-4 italic"
          style={{ color: colors.accent }}
        >
          AQ
        </motion.div>
        <div className="w-48 h-px bg-gray-200 mx-auto overflow-hidden">
          <motion.div
            className="h-full"
            style={{ background: colors.accent, width: `${progress}%` }}
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-xs tracking-[0.3em] uppercase"
          style={{ color: colors.textMuted }}
        >
          Loading Experience
        </motion.p>
      </div>
    </motion.div>
  );
}

// ─── ENHANCED CURSOR ────────────────────────────────────
function Cursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const springConfig = { damping: 25, stiffness: 300 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      const isClickable = target.closest("a, button, [data-cursor]");
      setIsPointer(!!isClickable);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-cursor='expand']")) setIsHovering(true);
    };

    const handleMouseOut = () => setIsHovering(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="rounded-full bg-white"
          animate={{
            width: isHovering ? 80 : 6,
            height: isHovering ? 80 : 6,
            opacity: isPointer ? 1 : 0.5,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="fixed pointer-events-none z-[9998]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="rounded-full border"
          style={{ borderColor: colors.accent }}
          animate={{
            width: isHovering ? 100 : 40,
            height: isHovering ? 100 : 40,
            opacity: isHovering ? 0.2 : 0.6,
          }}
          transition={{ duration: 0.3, ease: easing.smooth }}
        />
      </motion.div>
    </>
  );
}

// ─── NAVIGATION ─────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 50);
      setHidden(currentScroll > lastScroll.current && currentScroll > 100);
      lastScroll.current = currentScroll;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "#projects" },
    { name: "Expertise", href: "#skills" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.4, ease: easing.smooth }}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6"
      style={{
        background: scrolled ? "rgba(250,248,245,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid ${colors.border}` : "none",
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="relative group">
          <span className="font-serif text-2xl tracking-tight" style={{ color: colors.primary }}>
            Abu<span className="italic" style={{ color: colors.accent }}>Qatada</span>
          </span>
          <motion.div
            className="absolute -bottom-1 left-0 h-px bg-current"
            initial={{ width: 0 }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.3 }}
            style={{ color: colors.accent }}
          />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm tracking-wide group"
              style={{ color: colors.textMuted }}
              data-cursor="expand"
            >
              <span className="relative z-10 group-hover:text-[#1A1814] transition-colors duration-300">
                {link.name}
              </span>
              <motion.div
                className="absolute inset-0 -z-10 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: colors.accent, opacity: 0.1 }}
              />
            </a>
          ))}
          <a
            href="mailto:sabuqatada@gmail.com"
            className="px-6 py-2.5 text-sm tracking-wide transition-all duration-300 hover:shadow-lg"
            style={{
              background: colors.primary,
              color: colors.background,
              boxShadow: "0 0 0 1px rgba(26,24,20,0.1)",
            }}
            data-cursor="expand"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden space-y-1.5 group">
          <span className="block w-6 h-px bg-current transition-transform origin-center" />
          <span className="block w-4 h-px bg-current transition-all" />
        </button>
      </div>
    </motion.nav>
  );
}

// ─── HERO SECTION ───────────────────────────────────────
function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{ background: colors.background }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          style={{ y, opacity }}
          className="absolute top-1/4 right-0 w-[600px] h-[600px] opacity-[0.03]"
        >
          <div className="w-full h-full rounded-full border-[40px]" style={{ borderColor: colors.accent }} />
        </motion.div>
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(${colors.accent} 1px, transparent 1px), linear-gradient(90deg, ${colors.accent} 1px, transparent 1px)`,
            backgroundSize: "100px 100px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-px" style={{ background: colors.accent }} />
              <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: colors.accent }}>
                Full Stack Developer
              </span>
            </motion.div>

            <div className="overflow-hidden mb-2">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: easing.luxury }}
                className="font-serif text-[clamp(60px,12vw,140px)] leading-[0.9] tracking-tight"
                style={{ color: colors.primary }}
              >
                Abu Qatada
              </motion.h1>
            </div>

            <div className="overflow-hidden mb-12">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: easing.luxury }}
                className="font-serif text-[clamp(60px,12vw,140px)] leading-[0.9] tracking-tight italic"
                style={{ 
                  color: "transparent",
                  WebkitTextStroke: `1px ${colors.accent}`,
                }}
              >
                Siddiqui
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="max-w-xl"
            >
              <p className="text-lg leading-relaxed mb-8" style={{ color: colors.textMuted }}>
                Building scalable digital products that bridge design and functionality. 
                Specializing in e-commerce platforms, SaaS applications, and immersive web experiences.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="group relative px-8 py-4 overflow-hidden"
                  style={{ background: colors.primary, color: colors.background }}
                  data-cursor="expand"
                >
                  <span className="relative z-10 flex items-center gap-2 text-sm tracking-widest uppercase">
                    View Projects
                    <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  <motion.div
                    className="absolute inset-0"
                    style={{ background: colors.accent }}
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </a>

                <a
                  href="#contact"
                  className="group px-8 py-4 border transition-all duration-300 hover:border-[#B8955A]"
                  style={{ borderColor: colors.border, color: colors.primary }}
                  data-cursor="expand"
                >
                  <span className="text-sm tracking-widest uppercase flex items-center gap-2">
                    Contact Me
                    <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Stats Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="lg:col-span-4 space-y-8 lg:pl-12 lg:border-l"
            style={{ borderColor: colors.border }}
          >
            {[
              { num: "06", label: "Projects", sublabel: "Delivered" },
              { num: "03", label: "Years", sublabel: "Experience" },
              { num: "100", label: "Percent", sublabel: "Commitment" },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-5xl" style={{ color: colors.accent }}>
                    {stat.num}
                  </span>
                  <span className="text-sm" style={{ color: colors.textMuted }}>
                    {stat.label}
                  </span>
                </div>
                <div className="text-xs tracking-widest uppercase mt-1" style={{ color: colors.textMuted, opacity: 0.6 }}>
                  {stat.sublabel}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: colors.textMuted }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-[#B8955A] to-transparent"
        />
      </motion.div>
    </section>
  );
}

// ─── PROJECTS GRID ────────────────────────────────────
function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="py-32 px-6 md:px-12" style={{ background: colors.background }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-8 h-px" style={{ background: colors.accent }} />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: colors.accent }}>
                Portfolio
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-7xl"
              style={{ color: colors.primary }}
            >
              Selected<br />
              <span className="italic" style={{ color: colors.accent }}>Works</span>
            </motion.h2>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-sm text-sm leading-relaxed"
            style={{ color: colors.textMuted }}
          >
            A curated collection of projects spanning e-commerce, SaaS, and corporate digital experiences.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative"
              data-cursor="expand"
            >
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
                {/* Image Container */}
                <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-gray-100">
                  <div 
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${project.id === "01" ? "#f5e6d3" : project.id === "02" ? "#e8dfd5" : "#f0ebe3"} 0%, ${project.id === "01" ? "#e8d5c4" : project.id === "02" ? "#dcd0c0" : "#e5e0d8"} 100%)`
                    }}
                  >
                    {/* Placeholder for project image - replace with actual Image component */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-serif text-6xl opacity-10" style={{ color: colors.primary }}>
                        {project.id}
                      </span>
                    </div>
                  </div>
                  
                  {/* Overlay */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ background: "rgba(26,24,20,0.8)" }}
                  >
                    <div className="text-center">
                      <span className="text-white text-sm tracking-widest uppercase mb-2 block">View Project</span>
                      <ArrowUpRight className="mx-auto text-white" size={24} />
                    </div>
                  </motion.div>

                  {/* Project Number */}
                  <div className="absolute top-4 left-4 font-serif text-sm" style={{ color: colors.accent }}>
                    {project.id}
                  </div>
                </div>

                {/* Content */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-2xl mb-1 group-hover:text-[#B8955A] transition-colors duration-300" style={{ color: colors.primary }}>
                      {project.name}
                    </h3>
                    <p className="text-xs tracking-widest uppercase" style={{ color: colors.textMuted }}>
                      {project.category} — {project.year}
                    </p>
                  </div>
                  <div className="hidden md:flex gap-2">
                    {project.tech.slice(0, 2).map((tech) => (
                      <span 
                        key={tech} 
                        className="text-[10px] px-2 py-1 border rounded-full"
                        style={{ borderColor: colors.border, color: colors.textMuted }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a
            href="https://github.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase group"
            style={{ color: colors.accent }}
            data-cursor="expand"
          >
            View All Projects
            <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── SKILLS SECTION ────────────────────────────────────
function Skills() {
  return (
    <section id="skills" className="py-32 px-6 md:px-12 relative overflow-hidden" style={{ background: colors.primary }}>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Header */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px" style={{ background: colors.accent }} />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: colors.accent }}>
                Capabilities
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl mb-8"
              style={{ color: colors.background }}
            >
              Technical<br />
              <span className="italic" style={{ color: colors.accent }}>Expertise</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base leading-relaxed max-w-md"
              style={{ color: colors.textMuted }}
            >
              Full-stack proficiency with a focus on modern JavaScript ecosystems, 
              scalable architecture, and pixel-perfect implementation.
            </motion.p>
          </div>

          {/* Right: Skills Grid */}
          <div className="grid gap-8">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border-b pb-8"
                style={{ borderColor: "rgba(184,149,90,0.2)" }}
              >
                <h3 className="text-xs tracking-[0.2em] uppercase mb-4" style={{ color: colors.accent }}>
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 text-sm border transition-all duration-300 hover:bg-[#B8955A] hover:border-[#B8955A] hover:text-[#1A1814] cursor-default"
                      style={{ 
                        borderColor: "rgba(184,149,90,0.3)", 
                        color: colors.background 
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -right-20 -top-20 w-96 h-96 opacity-10 pointer-events-none"
        >
          <div className="w-full h-full border border-[#B8955A] rounded-full" />
          <div className="absolute inset-12 border border-[#B8955A] rounded-full" />
          <div className="absolute inset-24 border border-[#B8955A] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

// ─── ABOUT SECTION ──────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12" style={{ background: colors.surface }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[3/4] relative overflow-hidden" style={{ background: colors.background }}>
              {/* Abstract Portrait Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-serif text-[120px] leading-none italic" style={{ color: colors.accent, opacity: 0.2 }}>
                    AQ
                  </div>
                </div>
              </div>
              
              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 bg-[#B8955A] p-6 shadow-2xl"
              >
                <div className="font-serif text-3xl text-white mb-1">6+</div>
                <div className="text-[10px] tracking-widest uppercase text-white/80">
                  Years Active
                </div>
              </motion.div>

              {/* Border Frame */}
              <div className="absolute inset-4 border pointer-events-none" style={{ borderColor: colors.accent, opacity: 0.3 }} />
            </div>
          </motion.div>

          {/* Content Side */}
          <div className="lg:col-span-7 lg:pl-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px" style={{ background: colors.accent }} />
                <span className="text-xs tracking-[0.3em] uppercase" style={{ color: colors.accent }}>
                  About Me
                </span>
              </div>

              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8" style={{ color: colors.primary }}>
                Crafting digital experiences with{" "}
                <span className="italic" style={{ color: colors.accent }}>precision</span>{" "}
                and purpose
              </h2>

              <div className="space-y-6 text-base leading-relaxed" style={{ color: colors.textMuted }}>
                <p>
                  Based in Mumbai, I specialize in building production-grade web applications 
                  that bridge the gap between elegant design and robust functionality. My work 
                  spans from high-converting e-commerce platforms to complex SaaS applications.
                </p>
                <p>
                  With expertise across the JavaScript ecosystem — React, Next.js, Node.js, and 
                  modern databases — I approach each project with a focus on scalability, 
                  performance, and user experience.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Mail, text: "sabuqatada@gmail.com", href: "mailto:sabuqatada@gmail.com" },
                  { icon: Phone, text: "+91 84336 39947", href: "tel:+918433639947" },
                  { icon: MapPin, text: "Malad, Mumbai", href: "#" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-3 group"
                    data-cursor="expand"
                  >
                    <div 
                      className="w-10 h-10 flex items-center justify-center border transition-all duration-300 group-hover:bg-[#B8955A] group-hover:border-[#B8955A]"
                      style={{ borderColor: colors.border }}
                    >
                      <item.icon size={16} className="group-hover:text-white transition-colors" style={{ color: colors.accent }} />
                    </div>
                    <span className="text-sm" style={{ color: colors.primary }}>{item.text}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT SECTION ────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 relative overflow-hidden" style={{ background: colors.background }}>
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs tracking-[0.3em] uppercase block mb-6" style={{ color: colors.accent }}>
            Let's Collaborate
          </span>
          
          <h2 className="font-serif text-6xl md:text-8xl mb-8" style={{ color: colors.primary }}>
            Have a project<br />
            <span className="italic" style={{ color: colors.accent }}>in mind?</span>
          </h2>

          <p className="text-lg max-w-xl mx-auto mb-12" style={{ color: colors.textMuted }}>
            I'm currently available for freelance work and open to discussing new opportunities. 
            Let's create something exceptional together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:sabuqatada@gmail.com"
              className="group relative px-10 py-5 overflow-hidden inline-flex items-center gap-3"
              style={{ background: colors.primary, color: colors.background }}
              data-cursor="expand"
            >
              <Mail size={18} />
              <span className="text-sm tracking-widest uppercase relative z-10">Start a Conversation</span>
              <motion.div
                className="absolute inset-0 bg-[#B8955A]"
                initial={{ y: "100%" }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.3 }}
              />
            </a>

            <a
              href="tel:+918433639947"
              className="px-10 py-5 border text-sm tracking-widest uppercase transition-all duration-300 hover:border-[#B8955A] hover:text-[#B8955A]"
              style={{ borderColor: colors.border, color: colors.primary }}
              data-cursor="expand"
            >
              Schedule a Call
            </a>
          </div>
        </motion.div>
      </div>

      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span 
          className="font-serif text-[20vw] whitespace-nowrap select-none"
          style={{ 
            color: "transparent", 
            WebkitTextStroke: `1px ${colors.border}`,
            opacity: 0.5 
          }}
        >
          CONTACT
        </span>
      </div>
    </section>
  );
}

// ─── FOOTER ─────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 border-t" style={{ background: colors.primary, borderColor: "rgba(184,149,90,0.1)" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="font-serif text-xl italic" style={{ color: colors.accent }}>
          Abu Qatada
        </span>
        
        <div className="flex gap-8 text-xs tracking-widest uppercase" style={{ color: colors.textMuted }}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="mailto:sabuqatada@gmail.com" className="hover:text-white transition-colors">Email</a>
        </div>

        <span className="text-xs" style={{ color: colors.textMuted }}>
          © {new Date().getFullYear()} — Mumbai, India
        </span>
      </div>
    </footer>
  );
}

// ─── MAIN PAGE ───────────────────────────────────────────
export default function Page() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {!loading && (
        <>
          <Cursor />
          <Navbar />
          <main>
            <Hero />
            <Projects />
            <Skills />
            <About />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
