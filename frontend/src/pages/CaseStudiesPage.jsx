import React from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  BarChart3, 
  Database, 
  TrendingUp, 
  Clock, 
  MapPin, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Globe,
  Briefcase
} from "lucide-react";
import { CASE_STUDIES } from "../data/caseStudies";
import { ScrollNudge } from "../components/ScrollNudge";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export function CaseStudiesPage() {
  useMeta("Illustrative Case Studies", "Explore illustrative data infrastructure, BI and analytics scenarios. These examples are not verified UnifiedBI client results.");
  const navigate = useNavigate();
  const { openBooking } = useOutletContext();

  return (
    <div className="bg-white">
      <ScrollNudge onBook={openBooking} label="Working on a similar challenge?" />
      {/* Hero Section */}
      <section className="page-hero bg-brand-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#2457A6_0%,transparent_50%)] opacity-30"></div>
        <div className="section-container relative text-center">
          <motion.div 
            initial="initial"
            animate="animate"
            className="max-w-3xl mx-auto space-y-10"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <span className="text-[10px] font-bold tracking-[0.3em] text-brand-accent-text uppercase">
                Illustrative scenarios
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-[56px] lg:leading-[60px] font-display font-bold leading-[1.05] tracking-tight">
              Data challenges, <span className="text-brand-accent-text">explained.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl text-gray-400 leading-relaxed font-light">
              Explore example approaches across financial services, logistics and commerce. These scenarios, figures and quotations are illustrative, not verified client engagements, testimonials or promised outcomes.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Aggregate Stats / Trust Strip */}
      <div className="bg-white border-b border-gray-100 py-16 -mt-10 relative z-10">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: "Foundations", val: "Connect" },
              { label: "Definitions", val: "Align" },
              { label: "Quality", val: "Validate" },
              { label: "Decisions", val: "Enable" }
            ].map((stat, i) => (
              <div key={i} className="text-center md:border-r border-gray-100 last:border-0 px-4">
                <div className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-1">{stat.val}</div>
                <div className="text-[10px] font-bold text-brand-slate uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Grid */}
      <section className="section-spacing bg-gray-50">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {CASE_STUDIES.map((cs, i) => (
              <motion.div 
                key={cs.id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm hover:shadow-sm transition-all duration-200 flex flex-col group"
              >
                {/* Image banner with gradient overlay and pills */}
                <div className="relative h-52 overflow-hidden rounded-t-[2.5rem]">
                  <img
                    src={cs.image}
                    alt={cs.headline}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />
                  <div className="absolute bottom-4 left-6 right-6 flex justify-between items-center">
                    <div className="text-[10px] font-bold text-white uppercase tracking-[0.3em] bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                      {cs.industry}
                    </div>
                    <div className="flex items-center text-white text-[10px] font-bold uppercase tracking-widest bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                      <MapPin size={12} className="mr-1" />{cs.region}
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex-grow space-y-8">
                  <p className="text-xs font-medium text-brand-accent-text">Illustrative scenario / sample figures</p>
                  <h3 className="text-2xl font-bold text-brand-navy leading-tight group-hover:text-brand-accent-text transition-colors">
                    {cs.headline}
                  </h3>
                  
                  <p className="text-brand-slate text-sm leading-relaxed">
                    {cs.summary}
                  </p>

                  <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-6 border-t border-gray-50">
                    {cs.metrics.slice(0, 3).map((m, j) => (
                      <div key={j} className="space-y-1 text-center">
                        <div className="text-lg font-bold text-brand-navy leading-none">{m.value}</div>
                        <div className="text-[11px] font-bold text-brand-slate uppercase tracking-tighter leading-tight">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-[10px] font-bold text-brand-slate uppercase tracking-widest">
                    <span className="flex items-center"><Clock size={14} className="mr-1.5" /> {cs.duration}</span>
                    <span className="flex items-center"><Briefcase size={14} className="mr-1.5" /> {cs.investment}</span>
                  </div>
                  <button 
                    onClick={() => navigate(`/case-studies/${cs.id}`)}
                    aria-label={`Read illustrative scenario: ${cs.headline}`}
                    className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-all shadow-sm"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 -skew-x-12 transform translate-x-1/2"></div>
        <div className="section-container relative">
          <div className="max-w-3xl space-y-8">
            <h2 className="text-sm font-bold text-brand-accent-text uppercase tracking-[0.3em]">Facing a similar challenge?</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold leading-tight">Let's talk about your <span className="text-brand-accent-text">data infrastructure.</span></h3>
            <p className="text-xl text-gray-400">Schedule an introductory call to discuss your current situation and what we can accomplish together.</p>
            <div className="pt-6">
              <button
                onClick={() => openBooking()}
                className="px-10 py-5 bg-brand-blue hover:bg-brand-charcoal text-white rounded-lg font-bold text-lg transition-all shadow-sm shadow-blue-900/20"
              >
                Schedule a Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
