"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Calendar, 
  Send, 
  CheckCircle, 
  ChevronDown,
  MessageSquare,
  ArrowRight,
  Shield,
  Zap,
  Globe
} from "lucide-react";

// ─── DESIGN SYSTEM ──────────────────────────────────────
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

// ─── COMPONENTS ─────────────────────────────────────────

function MagneticButton({ children, className = "", variant = "primary", onClick }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative overflow-hidden px-8 py-4 font-medium tracking-wide transition-all duration-300 ${
        variant === "primary" 
          ? "bg-[#1C1917] text-white hover:shadow-xl" 
          : variant === "accent"
          ? "bg-[#B8955A] text-white hover:shadow-lg hover:shadow-[#B8955A]/20"
          : "border-2 border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-white"
      } ${className} group`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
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

function ContactCard({ icon: Icon, title, value, action, href, delay }: any) {
  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="group block p-6 bg-white rounded-xl border border-[#E7E5E4] hover:border-[#B8955A]/30 hover:shadow-lg transition-all duration-300"
    >
      <div className="w-12 h-12 bg-[#FAF8F5] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#B8955A] transition-colors">
        <Icon className="text-[#B8955A] group-hover:text-white transition-colors" size={24} />
      </div>
      <h3 className="font-medium text-[#1C1917] mb-1">{title}</h3>
      <p className="text-[#78716C] text-sm mb-3">{value}</p>
      <span className="text-sm font-medium text-[#B8955A] flex items-center gap-1">
        {action}
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </span>
    </motion.a>
  );
}

function FAQItem({ question, answer, isOpen, onClick }: any) {
  return (
    <div className="border-b border-[#E7E5E4] last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="font-medium text-[#1C1917] group-hover:text-[#B8955A] transition-colors pr-8">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className="text-[#78716C]" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[#78716C] leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── MAIN PAGE ──────────────────────────────────────────
export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const contactMethods = [
    {
      icon: Calendar,
      title: "Schedule a Call",
      value: "30-min Strategy Session",
      action: "Book Now",
      href: "#calendly",
      delay: 0.1
    },
    {
      icon: Phone,
      title: "Call Directly",
      value: "+91 84336 39947",
      action: "Call Now",
      href: "tel:+918433639947",
      delay: 0.2
    },
    {
      icon: Mail,
      title: "Send an Email",
      value: "sabuqatada@gmail.com",
      action: "Compose",
      href: "mailto:sabuqatada@gmail.com",
      delay: 0.3
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      value: "Quick Questions",
      action: "Message",
      href: "https://wa.me/918433639947",
      delay: 0.4
    }
  ];

  const faqs = [
    {
      question: "How quickly can you start my project?",
      answer: "I typically begin new projects within 1-2 weeks of contract signing. For urgent needs, I offer expedited timelines at a premium. Currently booking for next month."
    },
    {
      question: "What is your pricing structure?",
      answer: "Projects are priced based on scope and business value, not hours. E-commerce sites start at ₹1.5L, SaaS platforms at ₹3L. I require 50% upfront, 50% on completion."
    },
    {
      question: "Do you work with clients outside Mumbai?",
      answer: "Absolutely. While I'm based in Mumbai, I work with businesses across India and internationally. Video calls and async communication make remote collaboration seamless."
    },
    {
      question: "What happens after the website launches?",
      answer: "I provide 30 days of complimentary support post-launch. After that, I offer monthly maintenance retainers (₹15K/month) covering updates, security, and minor changes."
    },
    {
      question: "Can you help with digital marketing too?",
      answer: "I focus on technical implementation—conversion optimization, SEO structure, and automation setup. For ongoing PPC or content marketing, I partner with specialists I can recommend."
    }
  ];

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-[#E7E5E4] py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#B8955A] flex items-center justify-center text-white font-serif text-lg italic">
              A
            </div>
            <span className="font-serif text-lg font-medium text-[#1C1917]">
              Abu Qatada
            </span>
          </a>
          <a 
            href="/" 
            className="text-sm font-medium text-[#78716C] hover:text-[#1C1917] transition-colors"
          >
            ← Back to Home
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#B8955A]/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#059669] rounded-full animate-pulse" />
              <span className="text-sm font-medium text-[#059669]">Currently accepting new projects</span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-6xl text-[#1C1917] mb-6 leading-tight">
              Let's Build Something That <span className="italic text-[#B8955A]">Scales</span>
            </h1>
            
            <p className="text-lg text-[#78716C] leading-relaxed mb-8">
              Ready to turn your website into a revenue engine? Book a free strategy call 
              or send me your requirements. I'll respond within 24 hours.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 text-sm text-[#78716C]">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-[#B8955A]" />
                <span>24h Response Time</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-[#B8955A]" />
                <span>NDA Available</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-[#B8955A]" />
                <span>Fast Onboarding</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactMethods.map((method) => (
              <ContactCard key={method.title} {...method} />
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 px-6 md:px-12 bg-white" id="contact-form">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Left: Contact Form */}
            <div>
              <h2 className="font-serif text-3xl text-[#1C1917] mb-2">Send a Message</h2>
              <p className="text-[#78716C] mb-8">Tell me about your project and I'll get back with a detailed proposal.</p>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#1C1917] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-[#E7E5E4] focus:border-[#B8955A] focus:ring-1 focus:ring-[#B8955A] outline-none transition-all bg-[#FAF8F5]"
                        placeholder="Rahul Sharma"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1C1917] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-[#E7E5E4] focus:border-[#B8955A] focus:ring-1 focus:ring-[#B8955A] outline-none transition-all bg-[#FAF8F5]"
                        placeholder="rahul@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#1C1917] mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({...formState, company: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-[#E7E5E4] focus:border-[#B8955A] focus:ring-1 focus:ring-[#B8955A] outline-none transition-all bg-[#FAF8F5]"
                        placeholder="Acme Inc."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1C1917] mb-2">
                        Budget Range
                      </label>
                      <select
                        value={formState.budget}
                        onChange={(e) => setFormState({...formState, budget: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-[#E7E5E4] focus:border-[#B8955A] focus:ring-1 focus:ring-[#B8955A] outline-none transition-all bg-[#FAF8F5] text-[#78716C]"
                      >
                        <option value="">Select budget...</option>
                        <option value="50k-1L">₹50K - ₹1L</option>
                        <option value="1L-3L">₹1L - ₹3L</option>
                        <option value="3L-5L">₹3L - ₹5L</option>
                        <option value="5L+">₹5L+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1C1917] mb-2">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-[#E7E5E4] focus:border-[#B8955A] focus:ring-1 focus:ring-[#B8955A] outline-none transition-all bg-[#FAF8F5] resize-none"
                      placeholder="Tell me about your business goals, target audience, and what you're looking to achieve..."
                    />
                  </div>

                  <MagneticButton 
                    variant="primary" 
                    className="w-full md:w-auto"
                    onClick={() => {}}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Message
                        <Send size={18} />
                      </span>
                    )}
                  </MagneticButton>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#FAF8F5] p-8 rounded-2xl text-center border border-[#B8955A]/20"
                >
                  <div className="w-16 h-16 bg-[#059669]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-[#059669]" size={32} />
                  </div>
                  <h3 className="font-serif text-2xl text-[#1C1917] mb-2">Message Received!</h3>
                  <p className="text-[#78716C] mb-6">
                    Thanks for reaching out. I'll review your requirements and send a detailed proposal within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-[#B8955A] font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </div>

            {/* Right: Calendar & Info */}
            <div className="space-y-8">
              {/* Calendar Widget Placeholder */}
              <div className="bg-[#FAF8F5] p-8 rounded-2xl border border-[#E7E5E4]">
                <h3 className="font-serif text-2xl text-[#1C1917] mb-2">Prefer to Talk?</h3>
                <p className="text-[#78716C] mb-6">Book a 30-minute strategy call directly in my calendar.</p>
                
                <div className="aspect-[4/3] bg-white rounded-lg border-2 border-dashed border-[#E7E5E4] flex flex-col items-center justify-center mb-4">
                  <Calendar className="text-[#B8955A] mb-2" size={48} />
                  <p className="text-sm text-[#78716C] font-medium">Calendly Integration</p>
                  <p className="text-xs text-[#78716C]/60 mt-1">Embed your calendar here</p>
                </div>
                
                <MagneticButton variant="accent" className="w-full">
                  <Calendar size={18} />
                  View Available Slots
                </MagneticButton>
              </div>

              {/* Location Card */}
              <div className="bg-[#1C1917] text-white p-8 rounded-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="text-[#B8955A]" size={24} />
                    <h3 className="font-serif text-xl">Mumbai, India</h3>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed mb-4">
                    Available for in-person meetings in Malad, Mumbai. 
                    Also serving clients remotely across India and globally.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-[#B8955A]">
                    <Globe size={16} />
                    <span>IST (GMT+5:30)</span>
                  </div>
                </div>
                {/* Decorative Map Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#B8955A" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="30" fill="none" stroke="#B8955A" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="20" fill="none" stroke="#B8955A" strokeWidth="0.5" />
                  </svg>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#E7E5E4]">
                <Clock className="text-[#B8955A] flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-medium text-[#1C1917] mb-1">Working Hours</h4>
                  <p className="text-sm text-[#78716C]">Monday - Friday: 10:00 AM - 7:00 PM IST</p>
                  <p className="text-sm text-[#78716C]">Weekends: Limited availability</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 md:px-12 bg-[#FAF8F5]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl text-[#1C1917] mb-4">Common Questions</h2>
            <p className="text-[#78716C]">Everything you need to know before we start.</p>
          </div>

          <div className="bg-white rounded-2xl p-2 shadow-sm border border-[#E7E5E4]">
            {faqs.map((faq, index) => (
              <FAQItem 
                key={index} 
                {...faq} 
                isOpen={openFAQ === index}
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-[#78716C] text-sm">
              Have more questions?{" "}
              <a href="mailto:sabuqatada@gmail.com" className="text-[#B8955A] font-medium hover:underline">
                Email me directly
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 px-6 md:px-12 border-t border-[#E7E5E4]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#B8955A] flex items-center justify-center text-white font-serif italic">
              A
            </div>
            <span className="font-serif text-lg text-[#1C1917]">Abu Qatada</span>
          </div>
          
          <div className="flex gap-8 text-sm text-[#78716C]">
            <a href="mailto:sabuqatada@gmail.com" className="hover:text-[#1C1917] transition-colors">
              sabuqatada@gmail.com
            </a>
            <a href="tel:+918433639947" className="hover:text-[#1C1917] transition-colors">
              +91 84336 39947
            </a>
          </div>

          <p className="text-sm text-[#78716C]">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
