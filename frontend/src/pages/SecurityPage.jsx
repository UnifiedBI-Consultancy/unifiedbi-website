import React from "react";
import { motion } from "framer-motion";
import { useMeta } from "../lib/useMeta";
import { ShieldCheck, Lock, Server, UserCheck, Key, Eye, AlertCircle, FileText, Globe } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export function SecurityPage() {
  useMeta("Security & Governance", "UnifiedBI Consultancy's approach to data protection, access controls and accountable delivery. Controls are agreed for each engagement.");
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="page-hero bg-brand-navy text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,#22314C_0%,transparent_50%)]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <motion.div 
            initial="initial"
            animate="animate"
            className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            <ShieldCheck size={14} className="text-brand-accent-text" />
            Security & Governance Protocol
          </motion.div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold leading-tight">Zero-Trust Data Engineering</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Protecting your information starts with clear requirements, appropriate access and accountable delivery. We agree on security controls with you for each engagement.
          </p>
        </div>
      </section>

      {/* Security Pillars */}
      <section className="py-24">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Lock className="text-brand-accent-text" />,
                title: "Encryption Standards",
                desc: "We assess encryption in transit and at rest, key management and the capabilities of your chosen platforms. Specific controls are documented in the agreed scope."
              },
              {
                icon: <Key className="text-brand-accent-text" />,
                title: "Access Control",
                desc: "We design for least-privilege access and recommend multi-factor authentication. Identity integration and access requirements are agreed before implementation."
              },
              {
                icon: <Server className="text-brand-accent-text" />,
                title: "Network Security",
                desc: "Network isolation, firewall rules and database exposure are reviewed against your environment and approved architecture."
              }
            ].map((pillar, i) => (
              <div key={i} className="p-10 border border-gray-100 rounded-lg bg-gray-50/50 space-y-6">
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm">{pillar.icon}</div>
                <h3 className="text-xl font-bold text-brand-navy">{pillar.title}</h3>
                <p className="text-brand-slate leading-relaxed text-sm">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Frameworks */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-display font-bold text-brand-navy">Compliance & Regulatory Standards</h2>
            <p className="text-brand-slate">We consider applicable requirements during project scoping. These references are not claims of certification or independently verified compliance.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex gap-6 items-start">
              <div className="text-brand-accent-text bg-brand-light p-3 rounded-lg"><Globe size={24} /></div>
              <div className="space-y-2">
                <h4 className="font-bold text-brand-navy">Kenya DPA 2019</h4>
                <p className="text-sm text-brand-slate">Identify applicable obligations under the Data Protection Act 2019, including data handling, responsibilities and retention.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex gap-6 items-start">
              <div className="text-brand-accent-text bg-brand-light p-3 rounded-lg"><UserCheck size={24} /></div>
              <div className="space-y-2">
                <h4 className="font-bold text-brand-navy">EU GDPR</h4>
                <p className="text-sm text-brand-slate">Assess GDPR requirements where they apply to the engagement, processing roles and affected individuals.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex gap-6 items-start">
              <div className="text-brand-accent-text bg-brand-light p-3 rounded-lg"><ShieldCheck size={24} /></div>
              <div className="space-y-2">
                <h4 className="font-bold text-brand-navy">ISO/IEC 27001</h4>
                <p className="text-sm text-brand-slate">A reference framework for information security risk management, not a UnifiedBI certification claim.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex gap-6 items-start">
              <div className="text-brand-accent-text bg-brand-light p-3 rounded-lg"><Eye size={24} /></div>
              <div className="space-y-2">
                <h4 className="font-bold text-brand-navy">Operational Transparency</h4>
                <p className="text-sm text-brand-slate">Agree on ownership, documentation and appropriate audit evidence for the systems in scope.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Incident Response */}
      <section className="section-spacing">
        <div className="section-container">
          <div className="bg-brand-navy rounded-lg p-12 md:p-24 text-white relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-coral/20 blur-[100px]"></div>
            <div className="max-w-2xl space-y-10 relative z-10">
              <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-display font-bold">Continuous Monitoring & Response</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Monitoring coverage, alerting, support hours and incident responsibilities depend on your project and support agreement. We document these requirements rather than imply an unverified universal service guarantee.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-center gap-3">
                  <AlertCircle size={20} className="text-emerald-500" />
                  <span className="text-sm font-bold uppercase tracking-widest">Agreed support scope</span>
                </div>
                <div className="flex items-center gap-3">
                  <FileText size={20} className="text-emerald-500" />
                  <span className="text-sm font-bold uppercase tracking-widest">Documented responsibilities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
