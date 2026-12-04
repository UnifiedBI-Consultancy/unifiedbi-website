import React from "react";
import { useNavigate, useParams, useOutletContext, Link } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Briefcase, 
  CheckCircle2, 
  AlertCircle,
  BarChart3,
  Quote,
  Zap,
  ArrowRight
} from "lucide-react";
import { CASE_STUDIES, CASE_STUDIES_MAP } from "../data/caseStudies";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export function CaseStudyDetail() {
  const { id: caseId } = useParams();
  const navigate = useNavigate();
  const { openBooking } = useOutletContext();
  
  const cs = CASE_STUDIES_MAP.get(caseId);
  const others = CASE_STUDIES.filter(c => c.id !== caseId).slice(0, 2);
  useMeta(cs ? `Illustrative scenario: ${cs.title}` : "Case study not found", cs ? "Illustrative scenario with sample figures and quotations, not a verified client result. " + cs.summary : undefined);

  if (!cs) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-brand-navy">Case Study Not Found</h2>
        <Link to="/case-studies" className="text-brand-accent-text hover:underline">Return to Gallery</Link>
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="page-hero bg-brand-navy text-white">
        {/* Background image with multi-layer overlay for readability */}
        {cs.image && (
          <div className="absolute inset-0">
            <img src={cs.image} alt="" className="w-full h-full object-cover object-center" aria-hidden="true" />
            <div className="absolute inset-0 bg-brand-navy/75" />
            <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/40 via-transparent to-brand-navy/80" />
          </div>
        )}
        {!cs.image && (
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(${cs.color || '#22314C'} 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />
        )}
        <div className="section-container relative">
          <motion.div 
            initial="initial"
            animate="animate"
            className="max-w-4xl space-y-8"
          >
            <motion.button 
              variants={fadeInUp}
              onClick={() => navigate(-1)}
              className="flex items-center text-xs font-bold uppercase tracking-widest text-brand-accent-text hover:text-white transition-colors"
            >
              <ArrowLeft size={16} className="mr-2" /> Back to Intelligence Gallery
            </motion.button>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
              <span className="px-4 py-1 bg-white text-brand-navy rounded-full text-xs font-medium">Illustrative scenario, not a client result</span>
              <span className="px-4 py-1 bg-white/10 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest">{cs.industry}</span>
              <span className="px-4 py-1 bg-white/10 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5"><MapPin size={12} /> {cs.region}</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-2xl sm:text-3xl lg:text-[56px] lg:leading-[60px] font-display font-bold leading-[1.1] tracking-tight">
              {cs.headline}
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl text-gray-400 leading-relaxed max-w-3xl">
              {cs.summary}
            </motion.p>

            <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 pt-12 border-t border-white/10">
              {[
                { label: "Duration", val: cs.duration, icon: <Clock size={14} /> },
                { label: "Engagement", val: cs.investment, icon: <Briefcase size={14} /> },
                { label: "Client Type", val: cs.client.type, icon: <Zap size={14} /> },
                { label: "Focus Area", val: cs.services[0], icon: <BarChart3 size={14} /> }
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    {item.icon} {item.label}
                  </div>
                  <div className="text-sm font-bold text-white">{item.val}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact Dashboard Section */}
      <section className="section-spacing bg-white">
        <div className="section-container">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 md:p-12 grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12 items-center">
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest">Core Outcomes</h2>
              <h3 className="text-3xl font-display font-bold text-brand-navy">Measuring the Transformation</h3>
              <p className="text-brand-slate text-sm leading-relaxed">Sample figures for this illustrative scenario. Results and any quotations below are not verified client evidence or promised outcomes.</p>
            </div>
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {cs.metrics.map((m, i) => (
                <div key={i} className="p-6 bg-gray-50 rounded-lg border border-gray-100 space-y-2 text-center">
                  <div className="text-3xl font-display font-bold text-brand-accent-text">{m.value}</div>
                  <div className="text-[10px] font-bold text-brand-navy uppercase tracking-widest">{m.label}</div>
                  <div className="text-[10px] text-gray-400 font-medium">{m.before} → {m.after}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Body */}
      <section className="section-spacing bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
            
            {/* Main Narrative */}
            <div className="lg:col-span-8 space-y-24">
              
              {/* Problem Statement */}
              <div className="space-y-10">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                  <AlertCircle size={16} /> The Operational Crisis
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-display font-bold text-brand-navy">{cs.problem.title}</h2>
                <div className="text-lg text-brand-slate leading-relaxed space-y-6">
                  <p>{cs.problem.body}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cs.problem.impacts.map((imp, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg text-sm text-brand-navy font-medium">
                      <div className="text-red-500 mt-1">•</div>
                      {imp}
                    </div>
                  ))}
                </div>
              </div>

              {/* Solution Roadmap */}
              <div className="space-y-12">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-light text-brand-accent-text rounded-xl text-[10px] font-bold uppercase tracking-widest">
                  <CheckCircle2 size={16} /> Technical Implementation
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-display font-bold text-brand-navy">The Engineering Framework</h2>
                
                <div className="space-y-6">
                  {cs.solution.map((phase, i) => (
                    <div key={i} className="group relative flex flex-col md:flex-row gap-8 p-8 border border-gray-100 rounded-lg hover:shadow-sm transition-all duration-200 bg-white">
                      <div className="md:w-48 shrink-0">
                        <div className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest mb-1">{phase.phase}</div>
                        <div className="text-xl font-bold text-brand-navy">{phase.weeks}</div>
                      </div>
                      <div className="space-y-4 flex-grow">
                        <h4 className="text-xl font-bold text-brand-navy group-hover:text-brand-accent-text transition-colors">{phase.title}</h4>
                        <ul className="space-y-3">
                          {phase.items.map((item, j) => (
                            <li key={j} className="flex items-start gap-3 text-brand-slate text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-1.5 shrink-0"></div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Details */}
            <div className="lg:col-span-4 space-y-12">
              
              {/* Financial Impact */}
              <div className="bg-brand-navy rounded-lg p-8 md:p-10 text-white space-y-8 shadow-sm">
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest">Financial Impact</h4>
                  <div className="text-3xl md:text-5xl font-display font-bold">{cs.impact.saved}</div>
                  <p className="text-sm text-gray-400">{cs.impact.savedDesc}</p>
                </div>
                <div className="space-y-2 pt-8 border-t border-white/10">
                  <h4 className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest">Performance ROI</h4>
                  <div className="text-3xl md:text-5xl font-display font-bold">{cs.impact.roi}</div>
                  <p className="text-sm text-gray-400">{cs.impact.roiDesc}</p>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed italic">"{cs.impact.retainer}"</p>
              </div>

              {/* Stack Used */}
              <div className="p-8 md:p-10 border border-gray-100 rounded-lg space-y-8 bg-gray-50/50">
                <h4 className="text-[10px] font-bold text-brand-navy uppercase tracking-widest flex items-center gap-2">
                  <Briefcase size={14} /> Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cs.tools.map(tool => (
                    <span key={tool} className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-bold text-brand-slate">{tool}</span>
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div className="relative p-8 md:p-10 bg-brand-light rounded-lg space-y-6 overflow-hidden">
                <Quote className="absolute -top-4 -right-4 w-24 h-24 text-brand-accent-text/10" />
                <p className="text-xl font-display font-bold text-brand-navy italic leading-relaxed relative z-10">"{cs.quote.text}"</p>
                <div className="pt-6 border-t border-brand-blue/20">
                  <div className="font-bold text-brand-navy">{cs.quote.author}</div>
                  <div className="text-xs text-brand-slate uppercase tracking-widest">{cs.quote.title}</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Navigation to others */}
      <section className="section-spacing bg-gray-50">
        <div className="section-container">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest">More Stories</h4>
              <h3 className="text-xl sm:text-2xl lg:text-4xl font-display font-bold text-brand-navy">Other Transformations</h3>
            </div>
            <Link to="/case-studies" className="hidden md:flex items-center gap-2 text-brand-navy font-bold hover:text-brand-accent-text transition-colors">
              Explore All <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {others.map(other => (
              <Link to={`/case-studies/${other.id}`} key={other.id} className="group bg-white p-10 rounded-lg border border-gray-100 hover:shadow-sm transition-all duration-200">
                <div className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest mb-4">{other.industry}</div>
                <h4 className="text-2xl font-bold text-brand-navy mb-6 group-hover:text-brand-accent-text transition-colors">{other.headline}</h4>
                <div className="flex items-center text-xs font-bold text-brand-slate uppercase tracking-widest">Read Story <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-all" /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-spacing">
        <div className="section-container">
          <div className="bg-brand-navy rounded-lg p-8 md:p-24 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#22314C_0%,transparent_50%)] opacity-20"></div>
            <div className="max-w-2xl mx-auto relative z-10 space-y-10">
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold leading-tight">Facing a similar challenge?</h2>
              <p className="text-xl text-gray-400">If this engagement resonates with a problem you're working through, we're happy to have a direct conversation about your situation.</p>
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
