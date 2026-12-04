import React from "react";
import { useParams, Link, useOutletContext } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Zap, 
  BarChart3,
  Database,
  Target,
  Clock,
  Briefcase
} from "lucide-react";
import { SERVICES, SERVICES_MAP } from "../data/services";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export function ServiceDetailPage() {
  const { id } = useParams();
  const { openBooking } = useOutletContext();
  const service = SERVICES_MAP.get(id);
  useMeta(service?.title, service?.desc);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-navy">Service Not Found</h1>
          <Link to="/services" className="text-brand-accent-text font-bold hover:underline flex items-center justify-center gap-2">
            <ArrowLeft size={20} /> Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="page-hero bg-brand-light border-b border-brand-border">
        <div className="section-container">
          <Link to="/services" className="inline-flex items-center gap-2 text-brand-slate hover:text-brand-accent-text transition-colors mb-12 font-bold text-sm uppercase tracking-widest">
            <ArrowLeft size={16} /> Back to Catalog
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="initial" animate="animate" className="space-y-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-light text-brand-accent-text rounded-full text-xs font-bold uppercase tracking-widest">
                <span className="text-lg">{service.icon}</span>
                Core Capability
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold text-brand-navy leading-tight">
                {service.title}
              </h1>
              <p className="text-xl text-brand-slate leading-relaxed">
                {service.desc}
              </p>
              <button 
                onClick={() => openBooking()}
                className="px-10 py-5 bg-brand-navy text-white rounded-lg font-bold text-lg shadow-sm shadow-navy-100 hover:scale-105 transition-all"
              >
                Inquire About this Capability
              </button>
            </motion.div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-brand-blue/20 to-transparent rounded-lg blur-2xl group-hover:blur-3xl transition-all"></div>
              <div className="relative bg-white border border-gray-100 rounded-lg p-10 shadow-sm space-y-8">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Typical Deliverables</h3>
                <div className="space-y-4">
                  {service.deliverables.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="mt-1 bg-emerald-50 text-emerald-600 rounded-full p-1"><CheckCircle2 size={16} /></div>
                      <span className="text-brand-navy font-medium leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details & Use Cases */}
      <section className="section-spacing">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            <div className="lg:col-span-2 space-y-16">
              <div className="space-y-8">
                <h2 className="text-3xl font-display font-bold text-brand-navy">Engagement Methodology</h2>
                <p className="text-lg text-brand-slate leading-relaxed">
                  Every engagement starts with a technical discovery phase to align your existing architecture with target outcomes. We don't just provide documentation; we engineer functional systems that persist.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                  <div className="p-8 bg-gray-50 rounded-lg space-y-4 border border-gray-100">
                    <div className="w-12 h-12 rounded-lg bg-white text-brand-accent-text flex items-center justify-center shadow-sm"><Target size={24} /></div>
                    <h4 className="font-bold text-brand-navy">Alignment</h4>
                    <p className="text-sm text-brand-slate">Mapping technical execution to board-level KPIs and operational objectives.</p>
                  </div>
                  <div className="p-8 bg-gray-50 rounded-lg space-y-4 border border-gray-100">
                    <div className="w-12 h-12 rounded-lg bg-white text-brand-accent-text flex items-center justify-center shadow-sm"><Clock size={24} /></div>
                    <h4 className="font-bold text-brand-navy">Velocity</h4>
                    <p className="text-sm text-brand-slate">Accelerating time-to-insight through automated pipelines and modern tooling.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-3xl font-display font-bold text-brand-navy">Client Use Cases</h2>
                <div className="space-y-6">
                  {service.usecases.map((usecase, i) => (
                    <div key={i} className="flex gap-6 p-8 border border-gray-100 rounded-lg hover:border-brand-blue/30 transition-colors bg-white">
                      <div className="text-brand-accent-text mt-1"><Briefcase size={24} /></div>
                      <p className="text-brand-navy font-medium leading-relaxed italic">"{usecase}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-12">
              {/* Stack Box */}
              <div className="bg-brand-navy rounded-lg p-10 text-white space-y-8">
                <h4 className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest">Engineering Stack</h4>
                <div className="space-y-8">
                  {service.tools.map(([cat, tools], i) => (
                    <div key={i} className="space-y-3">
                      <div className="text-xs font-bold text-gray-400">{cat}</div>
                      <div className="text-lg font-bold text-white">{tools}</div>
                    </div>
                  ))}
                </div>
                <div className="pt-8 border-t border-white/10">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    UnifiedBI Consultancy maintains platform-agnostic engineering standards while specializing in the modern cloud ecosystem.
                  </p>
                </div>
              </div>

              {/* Call to Action */}
              <div className="p-10 bg-brand-light rounded-lg space-y-6 border border-brand-blue/10">
                <h4 className="text-xl font-bold text-brand-navy leading-tight">Ready to integrate this capability?</h4>
                <p className="text-sm text-brand-slate">Schedule a 30-minute technical brief with one of our data engineers.</p>
                <button 
                  onClick={() => openBooking()}
                  className="w-full py-4 bg-brand-blue text-white rounded-xl font-bold text-sm shadow-sm shadow-blue-900/20"
                >
                  Schedule Technical Brief
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
