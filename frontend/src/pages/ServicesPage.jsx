import React, { useState, useEffect } from "react";
import { useOutletContext, Link } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Database, 
  BarChart3, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Search,
  Activity,
  Globe,
  Briefcase,
  Clock,
  Target,
  Rocket,
  Link as LinkIcon,
  Cloud,
  GraduationCap,
  Zap as FastIcon,
  Smartphone,
  Banknote,
  BrainCircuit
} from "lucide-react";
import { SERVICES } from "../data/services";
import { cn } from "../lib/utils";
import { ScrollNudge } from "../components/ScrollNudge";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const CATEGORIES = [
  { 
    id: "core", 
    label: "Core Capabilities", 
    desc: "The foundational infrastructure and strategy that drives data maturity.",
    services: ["engineering", "bi", "ml", "transformation", "governance", "strategy", "ops", "integration", "migration", "training"]
  },
  { 
    id: "specialized", 
    label: "Specialized Intelligence", 
    desc: "High-margin, strategic interventions for mature data organizations.",
    services: ["performance", "product", "financial", "decision"]
  }
];

function DeliverablesToggle({ items }) {
  const [isOpen, setIsOpen] = useState(false);
  if (!items || items.length === 0) return null;

  return (
    <div className="pt-2">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest flex items-center hover:text-brand-navy transition-colors"
      >
        {isOpen ? "Less Detail" : `+${items.length} More Deliverables`}
        <ChevronRight size={12} className={cn("ml-1 transition-transform", isOpen ? "rotate-90" : "")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden space-y-4 pt-4"
          >
            {items.map((d, i) => (
              <div key={i} className="flex items-center text-xs text-brand-charcoal font-medium">
                <CheckCircle2 size={14} className="text-emerald-500 mr-2 flex-shrink-0" />
                {d}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ICON_MAP = {
  ml: <BrainCircuit size={24} />,
  transformation: <Layers size={24} />,
  strategy: <Target size={24} />,
  bi: <BarChart3 size={24} />,
  engineering: <Database size={24} />,
  governance: <ShieldCheck size={24} />,
  ops: <Rocket size={24} />,
  integration: <LinkIcon size={24} />,
  migration: <Cloud size={24} />,
  training: <GraduationCap size={24} />,
  performance: <FastIcon size={24} />,
  product: <Smartphone size={24} />,
  financial: <Banknote size={24} />,
  decision: <BrainCircuit size={24} />
};

export function ServicesPage() {
  useMeta("What We Do", "Explore UnifiedBI Consultancy's data engineering, business intelligence, data science, digital transformation and governance services.");
  const { openBooking } = useOutletContext();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);

  const scrollToCategory = (id) => {
    setActiveCategory(id);
    const el = document.getElementById(id);
    if (el) {
      const offset = 120;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white">
      <ScrollNudge onBook={openBooking} label="Working on a similar challenge?" />
      {/* Hero Section */}
      <section className="page-hero bg-brand-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#2457A6_0%,transparent_50%)] opacity-30"></div>
        <div className="section-container relative">
          <motion.div 
            initial="initial"
            animate="animate"
            className="max-w-3xl space-y-6"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <span className="text-[10px] font-bold tracking-[0.3em] text-brand-accent-text uppercase">
                Practice Areas
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-[56px] lg:leading-[60px] font-display font-bold leading-[1.05] tracking-tight">
              What <span className="text-brand-accent-text">We Do</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl text-gray-400 leading-relaxed font-light">
              Our practice spans data strategy, engineering, BI, governance, and applied ML. Below is a full account of our capabilities — from foundational infrastructure to advanced analytical work.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => scrollToCategory(cat.id)}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all flex items-center gap-3 group"
                >
                  <span className="font-bold text-sm">{cat.label}</span>
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Category Navigation */}
      <div className="sticky top-20 z-40 bg-white border-b border-gray-100 py-3">
        <div className="section-container">
            <div className="flex justify-between items-center overflow-x-auto no-scrollbar pb-1">
              <div className="flex space-x-4 md:space-x-8 pr-4 md:pr-8">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => scrollToCategory(cat.id)}
                    className={cn(
                      "whitespace-nowrap pb-2 text-xs font-bold uppercase tracking-widest transition-all relative",
                      activeCategory === cat.id ? "text-brand-accent-text" : "text-gray-400 hover:text-brand-navy"
                    )}
                  >
                    {cat.label}
                    {activeCategory === cat.id && (
                      <motion.div layoutId="catUnderline" className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-blue" />
                    )}
                  </button>
                ))}
              </div>
              <button
                onClick={() => openBooking()}
                className="hidden md:flex items-center text-[10px] font-bold text-brand-accent-text uppercase tracking-widest group"
              >
                Schedule a Consultation <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
        </div>
      </div>

      {/* Grouped Service Content */}
      <div className="section-spacing space-y-16 lg:space-y-24">
        {CATEGORIES.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-40">
            <div className="section-container">
              {/* Category Header */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-12 mb-8 lg:mb-10 border-l-4 border-brand-blue pl-4 md:pl-8">
                <div className="lg:col-span-1">
                  <h2 className="text-xl sm:text-2xl lg:text-4xl font-display font-bold text-brand-navy mb-4">{cat.label}</h2>
                  <p className="text-brand-accent-text font-bold text-sm uppercase tracking-widest">{cat.id === "core" ? "Foundation" : "Advanced Work"}</p>
                </div>
                <div className="lg:col-span-2">
                  <p className="text-xl text-brand-slate leading-relaxed font-light">
                    {cat.desc}
                  </p>
                </div>
              </div>

              {/* Service Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                {cat.services.map((svcId) => {
                  const svc = SERVICES.find(s => s.id === svcId);
                  if (!svc) return null;
                  return (
                    <motion.div 
                      key={svc.id}
                      whileHover={{ y: -2 }}
                      className="bg-white border border-gray-100 rounded-lg p-6 md:p-8 shadow-sm hover:shadow-sm transition-all duration-200 flex flex-col group"
                    >
                      <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-brand-accent-text mb-8 group-hover:bg-brand-blue group-hover:text-white transition-all">
                        {ICON_MAP[svcId] || <Database size={24} />}
                      </div>
                      
                      <h3 className="text-xl font-bold text-brand-navy mb-4 group-hover:text-brand-accent-text transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-brand-slate leading-relaxed mb-8 flex-grow">
                        {svc.desc}
                      </p>

                      <div className="space-y-4 mb-8">
                        {svc.deliverables.slice(0, 3).map((d, i) => (
                          <div key={i} className="flex items-center text-xs text-brand-charcoal font-medium">
                            <CheckCircle2 size={14} className="text-emerald-500 mr-2 flex-shrink-0" />
                            {d}
                          </div>
                        ))}
                        <DeliverablesToggle items={svc.deliverables.slice(3)} />
                      </div>

                      <div className="pt-6 border-t border-gray-50 mt-auto space-y-3">
                        <Link 
                          to={`/services/${svc.id}`}
                          className="w-full py-4 border border-gray-100 rounded-xl text-sm font-bold text-brand-navy hover:bg-gray-50 transition-all flex items-center justify-center gap-2 group/btn"
                        >
                          Technical Details <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                        <button
                          onClick={() => openBooking()}
                          className="w-full py-4 bg-brand-navy text-white rounded-xl text-sm font-bold hover:bg-brand-charcoal transition-all flex items-center justify-center gap-2 group/btn"
                        >
                          Schedule a Consultation <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Global Delivery Standards */}
      <section className="section-spacing bg-gray-50 overflow-hidden">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="space-y-10">
              <h2 className="text-sm font-bold text-brand-accent-text uppercase tracking-widest">Our Standards</h2>
              <h3 className="text-2xl sm:text-3xl lg:text-6xl font-display font-bold text-brand-navy leading-tight">
                Enterprise Engineering <br />at <span className="text-brand-accent-text">Every Stage.</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: "Strategic Precision", desc: "Every project begins with a 12-24 month roadmap aligned to core business goals." },
                  { title: "Zero Lock-in", desc: "All systems are built on open standards and fully documented for internal ownership." },
                  { title: "High-Margin ROI", desc: "Specialized services focus on infrastructure efficiency and cost reduction." },
                  { title: "Global Scale", desc: "HQ in Nairobi, serving clients across EMEA and North American timezones." }
                ].map((s, i) => (
                  <div key={i} className="space-y-2">
                    <h4 className="font-bold text-brand-navy flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-blue"></div>
                      {s.title}
                    </h4>
                    <p className="text-xs text-brand-slate leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-10 bg-brand-coral/5 rounded-full blur-3xl"></div>
              <div className="relative bg-brand-navy rounded-lg p-12 text-white shadow-sm">
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent-text">
                      <Globe size={24} />
                    </div>
                    <div>
                      <div className="text-sm font-bold tracking-widest uppercase">Global Delivery</div>
                      <div className="text-xs text-gray-400">EMEA · Americas · Europe</div>
                    </div>
                  </div>
                  
                  <p className="text-lg text-gray-300 leading-relaxed italic">
                    "Clarity from complexity. We establish reliable data, explain what it means, and design practical systems that enable you to act with confidence."
                  </p>

                  <div className="flex items-center gap-4 pt-4">
                    <div className="w-10 h-10 rounded-full bg-gray-700"></div>
                    <div>
                      <div className="font-bold text-sm">Our brand promise</div>
                      <div className="text-xs text-gray-500">UnifiedBI Consultancy</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-spacing bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-brand-light rounded-lg text-brand-accent-text mb-4">
            <Target size={40} />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-6xl font-display font-bold text-brand-navy tracking-tight">Talk to our team about <span className="text-brand-accent-text">your requirements.</span></h2>
          <p className="text-brand-slate text-xl max-w-2xl mx-auto leading-relaxed">
            Whether you need a multi-year data strategy or a focused two-week audit, we'll tell you honestly what the right scope looks like.
          </p>
          <div className="pt-6">
            <button
              onClick={() => openBooking()}
              className="px-12 py-6 bg-brand-navy text-white rounded-lg font-bold text-xl hover:shadow-sm transition-all shadow-sm shadow-navy-100 active:scale-95"
            >
              Schedule a Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
