"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import { ArrowUpRight, TrendingUp, Users, Target, Mail, Phone, ChevronRight, Play, Quote } from "lucide-react";
import Image from "next/image";

// ─── BUSINESS DESIGN SYSTEM ─────────────────────────────
const colors = {
  background: "#FAF8F5",    // Warm cream
  surface: "#FFFFFF",
  primary: "#1C1917",       // Deep stone
  accent: "#B8955A",        // Executive gold
  success: "#059669",       // Growth green
  text: "#292524",
  textMuted: "#78716C",
  border: "rgba(184,149,90,0.12)",
};

// ─── BUSINESS DATA ──────────────────────────────────────
const results = [
  { metric: "340%", label: "Average ROI Increase", subtext: "For e-commerce clients" },
  { metric: "12K+", label: "Leads Generated", subtext: "Last 12 months" },
  { metric: "2.4M", label: "Revenue Influenced", subtext: "Through digital channels" },
  { metric: "94%", label: "Client Retention", subtext: "Long-term partnerships" },
];

const caseStudies = [
  {
    id: "01",
    client: "Firebeat",
    industry: "Consumer Electronics",
    challenge: "Low conversion rates on mobile accessories",
    solution: "Custom checkout optimization + automated upsells",
    results: [
      { label: "Conversion Rate", value: "+156%", icon: TrendingUp },
      { label: "Avg. Order Value", value: "+42%", icon: Target },
    ],
    testimonial: "Abu transformed our online store into a revenue machine. Sales doubled within 3 months.",
    author: "Rahul Mehta, CEO",
    image: "/api/placeholder/800/600",
  },
  {
    id: "02",
    client: "TalentMiner",
    industry: "SaaS / Recruitment",
    challenge: "High customer acquisition cost, low engagement",
    solution: "Lead scoring system + automated nurture campaigns",
    results: [
      { label: "Cost Per Lead", value: "-58%", icon: Target },
      { label: "User Engagement", value: "+200%", icon: Users },
    ],
    testimonial: "The automated funnel Abu built cut our acquisition costs in half while doubling quality leads.",
    author: "Priya Shah, Founder",
    image: "/api/placeholder/800/600",
  },
  {
    id: "03",
    client: "RN Associates",
    industry: "Interior Design",
    challenge: "No online presence, relying only on referrals",
    solution: "Immersive portfolio + VR showroom + lead capture",
    results: [
      { label: "Qualified Leads", value: "45/mo", icon: Users },
      { label: "Project Value", value: "+80%", icon: TrendingUp },
    ],
    testimonial: "We went from local to national. High-value clients now find us organically.",
    author: "Raj Nair, Director",
    image: "/api/placeholder/800/600",
  },
];

const services = [
  {
    title: "Conversion-Focused Websites",
    desc: "Landing pages and stores engineered to turn visitors into customers",
    features: ["A/B Testing", "Speed Optimization", "Mobile-First Design"],
  },
  {
    title: "Lead Generation Systems",
    desc: "Automated funnels that capture, nurture, and convert high-intent prospects",
    features: ["Email Automation", "CRM Integration", "Analytics Dashboard"],
  },
  {
    title: "E-Commerce Growth",
    desc: "Scalable online stores with seamless checkout and retention strategies",
    features: ["Custom Checkout", "Upsell Logic", "Inventory Sync"],
  },
];

// ─── COMPONENTS ─────────────────────────────────────────

function MagneticButton({ children, className = "", variant = "primary" }: any) {
  const ref = useRef<HTMLButtonElement>(null);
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

  const baseStyles = "relative overflow-hidden px-8 py-4 font-medium tracking-wide transition-all duration-300";
  const variants = {
    primary: "bg-[#1C1917] text-white hover:shadow-xl",
    accent: "bg-[#B8955A] text-white hover:shadow-lg hover:shadow-[#B8955A]/20",
    outline: "border-2 border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-white",
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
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
    </motion.button>
  );
}

function BusinessNavbar() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    window.addEventListener("scroll", () => setScrolled(window.scrollY > 50));
    return () => window.removeEventListener("scroll", () => setScrolled(window.Y > 50));
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#B8955A] flex items-center justify-center text-white font-serif text-xl italic">
            A
          </div>
          <span className="font-serif text-xl font-medium text-[#1C1917]">
            Abu Qatada
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {["Results", "Services", "Process", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-[#78716C] hover:text-[#1C1917] transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B8955A] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <MagneticButton variant="accent" className="text-sm">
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
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #B8955A 1px, transparent 0)`,
        backgroundSize: "40px 40px"
      }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#B8955A]/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#B8955A] rounded-full animate-pulse" />
              <span className="text-sm font-medium text-[#B8955A]">Accepting 2 New Clients This Month</span>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] mb-6 text-[#1C1917]">
              Websites That <span className="italic text-[#B8955A]">Convert</span> Visitors Into Revenue
            </h1>

            <p className="text-lg text-[#78716C] mb-8 max-w-lg leading-relaxed">
              I help Mumbai businesses build high-performance digital products that generate qualified leads and drive measurable revenue growth—not just pretty pages.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <MagneticButton variant="primary">
                Book Free Strategy Call
              </MagneticButton>
              <MagneticButton variant="outline">
                View Case Studies
              </MagneticButton>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 text-sm text-[#78716C]">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white" />
                ))}
              </div>
              <p>Trusted by 12+ Mumbai Businesses</p>
            </div>
          </motion.div>

          {/* Right Visual - ROI Focused */}
          <motion.div style={{ y }} className="relative">
            <div className="relative bg-white p-8 rounded-2xl shadow-2xl shadow-[#1C1917]/5 border border-[#B8955A]/10">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <p className="text-sm text-[#78716C] mb-1">Revenue Growth</p>
                  <p className="text-3xl font-serif text-[#059669]">+247%</p>
                </div>
                <div className="w-12 h-12 bg-[#059669]/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-[#059669]" size={24} />
                </div>
              </div>
              
              {/* Chart Visualization */}
              <div className="flex items-end gap-2 h-32 mb-4">
                {[40, 55, 45, 70, 85, 120, 140, 180, 220, 247].map((h, i) => (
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
                <span>Before</span>
                <span>After Implementation</span>
              </div>

              {/* Floating Badge */}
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
                    <p className="text-2xl font-serif text-[#1C1917]">1,240</p>
                    <p className="text-xs text-[#78716C]">New Leads This Month</p>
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

  return (
    <section id="results" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#B8955A] tracking-widest uppercase">Case Studies</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1C1917] mt-4 mb-6">
            Real Results for Real Businesses
          </h2>
          <p className="text-[#78716C] max-w-2xl mx-auto">
            Not just websites—revenue-generating assets. Here's how I've helped Mumbai businesses scale.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Case Study Selector */}
          <div className="space-y-4">
            {caseStudies.map((study, index) => (
              <motion.button
                key={study.id}
                onClick={() => setActiveStudy(index)}
                className={`w-full text-left p-6 rounded-xl transition-all duration-300 border ${
                  activeStudy === index 
                    ? "bg-[#FAF8F5] border-[#B8955A]/30 shadow-lg" 
                    : "bg-white border-transparent hover:bg-[#FAF8F5]"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-serif text-xl text-[#1C1917]">{study.client}</p>
                    <p className="text-sm text-[#78716C]">{study.industry}</p>
                  </div>
                  <span className="text-xs font-medium px-3 py-1 bg-[#B8955A]/10 text-[#B8955A] rounded-full">
                    {study.id}
                  </span>
                </div>
                {activeStudy === index && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="text-sm text-[#78716C] mt-2"
                  >
                    {study.challenge}
                  </motion.p>
                )}
              </motion.button>
            ))}
          </div>

          {/* Active Case Study Display */}
          <motion.div
            key={activeStudy}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#FAF8F5] rounded-2xl p-8 border border-[#B8955A]/10"
          >
            <div className="aspect-video bg-gray-200 rounded-xl mb-8 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#B8955A]/20 to-[#1C1917]/10">
                <span className="font-serif text-4xl italic text-[#1C1917]/20">{caseStudies[activeStudy].client}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {caseStudies[activeStudy].results.map((result, i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow-sm">
                  <result.icon size={20} className="text-[#B8955A] mb-2" />
                  <p className="text-2xl font-serif text-[#059669]">{result.value}</p>
                  <p className="text-xs text-[#78716C] mt-1">{result.label}</p>
                </div>
              ))}
            </div>

            <blockquote className="relative">
              <Quote className="absolute -top-2 -left-2 text-[#B8955A]/20" size={32} />
              <p className="text-[#1C1917] font-medium pl-6 border-l-2 border-[#B8955A]">
                "{caseStudies[activeStudy].testimonial}"
              </p>
              <cite className="block mt-4 text-sm text-[#78716C] pl-6 not-italic">
                — {caseStudies[activeStudy].author}
              </cite>
            </blockquote>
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
            Every project starts with your business goals. I don't just build websites—I build revenue systems.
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
          Book a free 30-minute strategy call. We'll audit your current setup and identify immediate opportunities for revenue growth.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-[#B8955A] text-white px-8 py-4 rounded-full font-medium hover:bg-[#D4AF77] transition-colors flex items-center justify-center gap-2">
            <Phone size={18} />
            Schedule Free Call
          </button>
          <button className="border border-white/20 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors">
            Download Portfolio PDF
          </button>
        </div>
        
        <p className="text-white/40 text-sm mt-6">No commitment required. Limited to 2 calls per week.</p>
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
          <a href="mailto:sabuqatada@gmail.com" className="hover:text-[#1C1917] transition-colors">sabuqatada@gmail.com</a>
          <a href="tel:+918433639947" className="hover:text-[#1C1917] transition-colors">+91 84336 39947</a>
        </div>

        <p className="text-sm text-[#78716C]">
          © {new Date().getFullYear()} Helping Mumbai Businesses Grow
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
