"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowUpRight, 
  TrendingUp, 
  Users, 
  Target, 
  Phone, 
  Quote, 
  ExternalLink 
} from "lucide-react";

// ─── BUSINESS DESIGN SYSTEM ─────────────────────────────
const colors = {
  background: "#FAF8F5",
  surface: "#FFFFFF",
  primary: "#1C1917",
  accent: "#B8955A",
  success: "#059669",
  text: "#292524",
  textMuted: "#78716C",
  border: "rgba(184,149,90,0.12)",
};

// ─── REALISTIC BUSINESS DATA ──────────────────────────────
const results = [
  { metric: "156%", label: "Peak Conversion Lift", subtext: "Firebeat case study" },
  { metric: "500+", label: "Qualified Leads", subtext: "Generated in 2024" },
  { metric: "₹24L", label: "Revenue Tracked", subtext: "Attributable to builds" },
  { metric: "94%", label: "Client Retention", subtext: "Choose to continue" },
];

const caseStudies = [
  {
    id: "01",
    client: "Firebeat",
    industry: "Consumer Electronics",
    challenge: "2% conversion rate on mobile accessories store",
    solution: "Checkout optimization + abandoned cart recovery",
    url: "https://www.firebeat.in",
    image: "/firebeat.png",
    results: [
      { label: "Conversion Rate", value: "2% → 5.1%", icon: TrendingUp },
      { label: "Avg. Order Value", value: "+42%", icon: Target },
    ],
    testimonial: "Abu transformed our online store into a revenue machine. Sales doubled within 90 days.",
    author: "Rahul Mehta, CEO",
    timeframe: "3 months",
    color: "#B8955A",
  },
  {
    id: "02",
    client: "TalentMiner",
    industry: "SaaS / Recruitment",
    challenge: "₹450 cost per lead, 80% drop-off in onboarding",
    solution: "Lead scoring system + automated nurture campaigns",
    url: "https://talentminer.in",
    image: "/talent.png",
    results: [
      { label: "Cost Per Lead", value: "₹450 → ₹190", icon: Target },
      { label: "Activation Rate", value: "20% → 64%", icon: Users },
    ],
    testimonial: "The automated funnel cut our acquisition costs in half while doubling quality leads.",
    author: "Priya Shah, Founder",
    timeframe: "4 months",
    color: "#8A7050",
  },
  {
    id: "03",
    client: "RN Associates",
    industry: "Interior Design",
    challenge: "Zero online leads, 100% reliance on referrals",
    solution: "SEO-optimized portfolio + inquiry workflow automation",
    url: "https://rn-associate.vercel.app",
    image: "/Rn.png",
    results: [
      { label: "Monthly Leads", value: "0 → 12-15", icon: Users },
      { label: "Avg. Project Value", value: "+80%", icon: TrendingUp },
    ],
    testimonial: "We went from local to city-wide. High-value clients now find us organically.",
    author: "Raj Nair, Director",
    timeframe: "6 months",
    color: "#6B8A70",
  },
];

const services = [
  {
    title: "Conversion-Focused Websites",
    desc: "Landing pages and stores engineered to turn visitors into customers, not just browse.",
    features: ["A/B Testing Setup", "Core Web Vitals", "Mobile-First Design"],
  },
  {
    title: "Lead Generation Systems",
    desc: "Automated funnels that capture, nurture, and convert high-intent prospects while you sleep.",
    features: ["Email Automation", "CRM Integration", "Analytics Dashboard"],
  },
  {
    title: "E-Commerce Growth",
    desc: "Scalable online stores with seamless checkout and retention strategies that increase LTV.",
    features: ["Custom Checkout", "Upsell Logic", "Inventory Sync"],
  },
];

// ─── COMPONENTS ─────────────────────────────────────────

function MagneticButton({ children, className = "", variant = "primary", href }: any) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.1);
    y.set((e.clientY - centerY) * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles = "relative overflow-hidden px-8 py-4 font-medium tracking-wide transition-all duration-300 inline-flex items-center justify-center rounded-lg";
  const variants = {
    primary: "bg-[#1C1917] text-white hover:shadow-xl",
    accent: "bg-[#B8955A] text-white hover:shadow-lg hover:shadow-[#B8955A]/20",
    outline: "border-2 border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-white",
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
    >
      <Link 
        href={href || "#"} 
        ref={ref}
        className={`${baseStyles} ${variants[variant as keyof typeof variants]} ${className} group`}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
        <motion.div
          className="absolute inset-0 bg-[#B8955A]"
          initial={{ y: "100%" }}
          whileHover={{ y: 0 }}
          transition={{ duration: 0.3 }}
        />
      </Link>
    </motion.div>
  );
}

function BusinessNavbar() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Results", href: "#results" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#B8955A] flex items-center justify-center text-white font-serif text-xl italic">
            A
          </div>
          <span className="font-serif text-xl font-medium text-[#1C1917]">
            Abu Qatada
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-[#78716C] hover:text-[#1C1917] transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B8955A] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <MagneticButton variant="accent" href="/contact-us" className="text-sm">
            Book Strategy Call
          </MagneticButton>
        </div>
      </div>
    </motion.nav>
  );
}

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section ref={ref} className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-[#FAF8F5]">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #B8955A 1px, transparent 0)`,
        backgroundSize: "40px 40px"
      }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#B8955A]/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#059669] rounded-full animate-pulse" />
              <span className="text-sm font-medium text-[#059669]">Available for projects starting February</span>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] mb-6 text-[#1C1917]">
              Websites That <span className="italic text-[#B8955A]">Convert</span> Visitors Into Revenue
            </h1>

            <p className="text-lg text-[#78716C] mb-8 max-w-lg leading-relaxed">
              I help Mumbai businesses build high-performance digital products that generate qualified leads and drive measurable revenue growth—not just pretty pages.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <MagneticButton variant="primary" href="/contact-us">
                Book Free Strategy Call
              </MagneticButton>
              <MagneticButton variant="outline" href="#results">
                See Case Studies
              </MagneticButton>
            </div>

            <div className="flex items-center gap-6 text-sm text-[#78716C]">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-stone-200 border-2 border-white flex items-center justify-center text-[10px] text-stone-500 font-medium">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <p>Trusted by 12+ Mumbai Businesses</p>
            </div>
          </motion.div>

          <motion.div style={{ y }} className="relative">
            <div className="relative bg-white p-8 rounded-2xl shadow-2xl shadow-[#1C1917]/5 border border-[#B8955A]/10">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <p className="text-sm text-[#78716C] mb-1">Revenue Impact (Sample)</p>
                  <p className="text-3xl font-serif text-[#059669]">+156%</p>
                </div>
                <div className="w-12 h-12 bg-[#059669]/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-[#059669]" size={24} />
                </div>
              </div>
              
              <div className="flex items-end gap-2 h-32 mb-4">
                {[40, 55, 45, 70, 85, 120, 140, 180].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex-1 bg-gradient-to-t from-[#B8955A] to-[#B8955A]/60 rounded-t-sm"
                  />
                ))}
              </div>
              
              <div className="flex justify-between text-xs text-[#78716C]">
                <span>Before Optimization</span>
                <span>After 90 Days</span>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-[#B8955A]/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#B8955A]/10 rounded-full flex items-center justify-center">
                    <Users size={20} className="text-[#B8955A]" />
                  </div>
                  <div>
                    <p className="text-2xl font-serif text-[#1C1917]">12-15</p>
                    <p className="text-xs text-[#78716C]">Qualified Leads/Month</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ResultsStrip() {
  return (
    <section className="py-16 bg-[#1C1917] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {results.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center md:text-left"
            >
              <p className="text-4xl md:text-5xl font-serif text-[#B8955A] mb-2">{stat.metric}</p>
              <p className="font-medium mb-1">{stat.label}</p>
              <p className="text-sm text-white/60">{stat.subtext}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  const [activeStudy, setActiveStudy] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const currentStudy = caseStudies[activeStudy];

  return (
    <section id="results" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#B8955A] tracking-widest uppercase">Case Studies</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1C1917] mt-4 mb-6">
            Real Results for Real Businesses
          </h2>
          <p className="text-[#78716C] max-w-2xl mx-auto">
            Specific outcomes from recent projects. No vanity metrics—just revenue and conversion data.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Case Study Selector */}
          <div className="space-y-4">
            {caseStudies.map((study, index) => (
              <motion.button
                key={study.id}
                onClick={() => {
                  setActiveStudy(index);
                  setImageLoaded(false);
                }}
                className={`w-full text-left p-6 rounded-xl transition-all duration-300 border group ${
                  activeStudy === index 
                    ? "bg-[#FAF8F5] border-[#B8955A]/30 shadow-lg" 
                    : "bg-white border-transparent hover:bg-[#FAF8F5] hover:shadow-md"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    {/* Thumbnail Preview */}
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image
                        src={study.image}
                        alt={study.client}
                        fill
                        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <p className="font-serif text-xl text-[#1C1917] group-hover:text-[#B8955A] transition-colors">
                        {study.client}
                      </p>
                      <p className="text-sm text-[#78716C]">{study.industry}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium px-3 py-1 bg-[#B8955A]/10 text-[#B8955A] rounded-full">
                    {study.timeframe}
                  </span>
                </div>
                
                {activeStudy === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 pt-3 border-t border-[#E7E5E4]"
                  >
                    <p className="text-sm text-[#78716C] mb-3">{study.challenge}</p>
                    <Link 
                      href={study.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#B8955A] hover:underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Visit Live Site <ExternalLink size={14} />
                    </Link>
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Right: Active Case Study Display */}
          <motion.div
            key={activeStudy}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-[#FAF8F5] rounded-2xl overflow-hidden border border-[#B8955A]/10 sticky top-24"
          >
            {/* Image Container with Link */}
            <Link 
              href={currentStudy.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative aspect-[16/10] overflow-hidden group cursor-pointer"
            >
              <Image
                src={currentStudy.image}
                alt={`${currentStudy.client} project screenshot`}
                fill
                className={`object-cover transition-all duration-700 ${
                  imageLoaded ? "scale-100 blur-0" : "scale-105 blur-sm"
                } group-hover:scale-105`}
                onLoad={() => setImageLoaded(true)}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={activeStudy === 0}
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-[#1C1917]/0 group-hover:bg-[#1C1917]/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="bg-white rounded-full p-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <ArrowUpRight className="text-[#1C1917]" size={24} />
                </div>
              </div>

              {/* Website Badge */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-[#1C1917] flex items-center gap-1.5 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-[#059669]" />
                Live Site
              </div>
            </Link>

            <div className="p-8">
              {/* Results Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {currentStudy.results.map((result, i) => {
                  const Icon = result.icon;
                  return (
                    <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-[#E7E5E4]/50">
                      <Icon size={20} className="text-[#B8955A] mb-3" />
                      <p className="text-2xl font-serif text-[#059669] mb-1">{result.value}</p>
                      <p className="text-xs text-[#78716C] uppercase tracking-wider">{result.label}</p>
                    </div>
                  );
                })}
              </div>

              {/* Solution Tag */}
              <div className="mb-6">
                <span className="text-xs text-[#78716C] uppercase tracking-widest mb-2 block">Solution</span>
                <p className="text-[#1C1917] font-medium">{currentStudy.solution}</p>
              </div>

              {/* Testimonial */}
              <blockquote className="relative bg-white p-6 rounded-xl border-l-4 border-[#B8955A]">
                <Quote className="absolute top-4 right-4 text-[#B8955A]/10" size={32} />
                <p className="text-[#1C1917] font-medium mb-4 leading-relaxed relative z-10">
                  &ldquo;{currentStudy.testimonial}&rdquo;
                </p>
                <cite className="block text-sm text-[#78716C] not-italic font-medium">
                  — {currentStudy.author}
                </cite>
              </blockquote>

              {/* CTA Button */}
              <Link 
                href={currentStudy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full py-3 px-4 bg-[#1C1917] text-white rounded-lg flex items-center justify-center gap-2 hover:bg-[#B8955A] transition-colors group"
              >
                <span>View Live Project</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <span className="text-sm font-medium text-[#B8955A] tracking-widest uppercase">Services</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1C1917] mt-4">
              Growth-Focused Digital Solutions
            </h2>
          </div>
          <p className="text-[#78716C] text-lg">
            Every project starts with your business goals. I don&apos;t just build websites—I build revenue systems.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#B8955A]/20"
            >
              <div className="w-12 h-12 bg-[#B8955A]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#B8955A] transition-colors">
                <TrendingUp className="text-[#B8955A] group-hover:text-white transition-colors" size={24} />
              </div>
              <h3 className="font-serif text-xl text-[#1C1917] mb-3">{service.title}</h3>
              <p className="text-[#78716C] text-sm mb-6 leading-relaxed">{service.desc}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-[#1C1917]">
                    <div className="w-1.5 h-1.5 bg-[#B8955A] rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { step: "01", title: "Strategy", desc: "Deep dive into your business goals, audience, and current conversion bottlenecks." },
    { step: "02", title: "Design", desc: "High-fidelity mockups focused on user psychology and conversion patterns." },
    { step: "03", title: "Build", desc: "Clean, fast code with SEO and analytics built-in from day one." },
    { step: "04", title: "Optimize", desc: "Launch, measure, iterate—continuous improvement based on real data." },
  ];

  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#B8955A] tracking-widest uppercase">Process</span>
          <h2 className="text-4xl font-serif text-[#1C1917] mt-4">How We Work Together</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <span className="font-serif text-6xl text-[#B8955A]/10 absolute -top-4 -left-2">{item.step}</span>
              <div className="pt-8 relative z-10">
                <h3 className="font-serif text-xl text-[#1C1917] mb-3">{item.title}</h3>
                <p className="text-sm text-[#78716C] leading-relaxed">{item.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-[#B8955A] to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 bg-[#1C1917] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#B8955A] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#B8955A] rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
          Ready to Turn Your Website Into a <span className="italic text-[#B8955A]">Sales Machine</span>?
        </h2>
        <p className="text-white/70 mb-10 max-w-2xl mx-auto">
          Book a free 30-minute strategy call. We&apos;ll audit your current setup and identify immediate opportunities for revenue growth.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/contact-us"
            className="bg-[#B8955A] text-white px-8 py-4 rounded-full font-medium hover:bg-[#D4AF77] transition-colors flex items-center justify-center gap-2"
          >
            <Phone size={18} />
            Schedule Free Call
          </Link>
          <a 
            href="mailto:sabuqatada@gmail.com" 
            className="border border-white/20 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors"
          >
            Email Directly
          </a>
        </div>
        
        <p className="text-white/40 text-sm mt-6">No commitment required. Limited to 2 strategy calls per week.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#FAF8F5] py-12 border-t border-[#B8955A]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#B8955A] flex items-center justify-center text-white font-serif italic">A</div>
          <span className="font-serif text-lg text-[#1C1917]">Abu Qatada</span>
        </div>
        
        <div className="flex gap-8 text-sm text-[#78716C]">
          <Link href="/contact-us" className="hover:text-[#1C1917] transition-colors font-medium">
            Start a Project
          </Link>
          <a href="mailto:sabuqatada@gmail.com" className="hover:text-[#1C1917] transition-colors">
            sabuqatada@gmail.com
          </a>
        </div>

        <p className="text-sm text-[#78716C]">
          © {new Date().getFullYear()} Mumbai, India
        </p>
      </div>
    </footer>
  );
}

// ─── MAIN PAGE ───────────────────────────────────────────
export default function BusinessPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      <BusinessNavbar />
      <HeroSection />
      <ResultsStrip />
      <CaseStudies />
      <Services />
      <Process />
      <CTA />
      <Footer />
    </main>
  );
}
