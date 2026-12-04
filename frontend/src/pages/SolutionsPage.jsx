import React, { useState, useEffect } from "react";
const cn = (...classes) => classes.filter(Boolean).join(' ');
import { useNavigate, useOutletContext } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Package, 
  ArrowRight,
  Database,
  BarChart3,
  TrendingUp,
  Search,
  ChevronLeft
} from "lucide-react";

const SOLUTIONS = [
  {
    id: "bi-dashboards",
    name: "BI & Dashboard Systems",
    tagline: "Executive Visibility & Real-time Monitoring",
    price: "Starting at $4,500",
    duration: "14 Days",
    icon: <BarChart3 />,
    badge: "Most Popular",
    popular: true,
    headline: "For leadership teams whose visibility into the business still depends on manually assembled spreadsheets and end-of-month reports.",
    perfect: "Growing mid-market companies that have data across multiple spreadsheets and need a unified executive view.",
    deliverables: [
      "Unified Data Warehouse (PostgreSQL/BigQuery)",
      "Automated ETL Pipelines (Fivetran/Airbyte)",
      "5 Core Executive Dashboards",
      "Mobile-responsive Analytics",
      "Stakeholder Training & Handover"
    ],
    process: [
      ["Day 1-3", "Data Audit", "Inventory of all current data sources and quality check."],
      ["Day 4-8", "Pipeline Build", "Automating data flow from CRM, ERP, and Finance tools."],
      ["Day 9-14", "Dashboard Design", "Building and testing 5 custom executive views."]
    ],
    notIncluded: [
      "Custom software development",
      "Ongoing data entry services",
      "External API subscription costs"
    ]
  },
  {
    id: "data-engineering",
    name: "Data Infrastructure",
    tagline: "Reliable, Automated Data Pipelines",
    price: "Starting at $7,500",
    duration: "21 Days",
    icon: <Database />,
    headline: "For organisations where reporting accuracy is limited by fragmented, manually maintained data workflows that accumulate errors upstream.",
    perfect: "Companies with high-volume data that suffer from frequent reporting errors or manual data cleaning.",
    deliverables: [
      "Custom ETL/ELT Pipeline Development",
      "Cloud Data Warehouse Architecture",
      "API Integration (SaaS & On-prem)",
      "Data Quality Monitoring System",
      "Infrastructure Documentation"
    ],
    process: [
      ["Week 1", "Architecture Plan", "Defining the optimal cloud data stack for your scale."],
      ["Week 2", "Infrastructure Setup", "Deploying data warehouse and security layers."],
      ["Week 3", "Pipeline Go-Live", "Final testing and automation of production workloads."]
    ],
    notIncluded: [
      "Hosting costs (AWS/Azure/GCP)",
      "Migration of legacy physical servers",
      "Hardware procurement"
    ]
  },
  {
    id: "ai-implementation",
    name: "AI & ML Implementation",
    tagline: "Predictive Analytics & Custom AI",
    price: "Custom Quote",
    duration: "30+ Days",
    icon: <TrendingUp />,
    headline: "For organisations with a stable data foundation that are ready to apply predictive capability to their operations, forecasting, or customer models.",
    perfect: "Mature data organizations ready to leverage machine learning for forecasting and automation.",
    deliverables: [
      "Custom ML Model Development",
      "Predictive Lead Scoring/Churn Models",
      "Natural Language Processing (NLP) tools",
      "AI Strategy & Roadmap",
      "Model Monitoring & Retraining Pipeline"
    ],
    process: [
      ["Month 1", "Discovery & Feasibility", "Identifying the highest-value AI use cases."],
      ["Month 2", "Model Prototyping", "Training models on historical business data."],
      ["Month 3", "Deployment", "Integrating AI insights into daily workflows."]
    ],
    notIncluded: [
      "Large-scale GPU hosting costs",
      "Data labeling/manual tagging",
      "General software maintenance"
    ]
  }
];

export function SolutionsPage() {
  useMeta("Solutions", "Five fixed-scope data engagements designed for mid-market organisations. Defined deliverables, fixed price, and a predictable timeline.");
  const { openBooking } = useOutletContext();
  const [selectedId, setSelectedId] = useState(SOLUTIONS[0].id);
  const [showExclusions, setShowExclusions] = useState(false);
  
  const solution = SOLUTIONS.find(s => s.id === selectedId) || SOLUTIONS[0];

  // Reset exclusions when switching solutions
  useEffect(() => {
    setShowExclusions(false);
  }, [selectedId]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="page-hero bg-brand-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#2457A6_0%,transparent_50%)] opacity-20"></div>
        <div className="section-container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8">
              <span className="text-[10px] font-bold tracking-[0.3em] text-brand-accent-text uppercase">
                Fixed-Scope Engagements
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold mb-8 tracking-tight leading-tight">
              Structured <span className="text-brand-accent-text">Data Engagements</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
              A set of fixed-scope engagements designed around the most common data infrastructure challenges in mid-market organisations. Defined scope, clear deliverables, and a predictable timeline.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid Selection */}
      <section className="section-spacing">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SOLUTIONS.map((s, idx) => {
              const active = selectedId === s.id;
              return (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  onClick={() => setSelectedId(s.id)}
                  className={`
                    text-left p-6 lg:p-8 rounded-lg border transition-colors duration-200 relative group flex flex-col
                    ${active
                      ? 'bg-white border-brand-blue ring-1 ring-brand-blue'
                      : 'bg-gray-50 border-gray-100 hover:bg-white hover:border-gray-200'}
                  `}
                >
                  <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-8 transition-all duration-200 ${active ? 'bg-brand-blue text-white shadow-lg shadow-blue-200' : 'bg-white border border-gray-100 group-hover:bg-brand-light'}`}>
                    {React.cloneElement(s.icon, { className: active ? 'text-white' : 'text-brand-accent-text', size: 24 })}
                  </div>
                  <h3 className={`text-2xl font-bold mb-3 ${active ? 'text-brand-navy' : 'text-brand-charcoal'}`}>{s.name}</h3>
                  <p className="text-sm text-brand-slate mb-8 leading-relaxed font-medium">{s.tagline}</p>
                  <div className="flex justify-between items-center pt-6 border-t border-gray-100 mt-auto">
                    <span className="text-base font-bold text-brand-navy">{s.price}</span>
                    <span className="text-[10px] font-bold text-brand-slate bg-gray-100 px-3 py-1 rounded-full uppercase tracking-widest">{s.duration}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed View */}
      <AnimatePresence mode="wait">
        <motion.section 
          key={solution.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="pb-14 sm:pb-16 lg:pb-20"
        >
          <div className="section-container">
            <div className="bg-white border border-gray-100 rounded-lg p-10 md:p-20 shadow-sm border-t-4 border-t-brand-blue">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-12 mb-12 md:mb-20">
                <div className="space-y-4">
                  <div className="text-brand-accent-text font-bold text-xs uppercase tracking-[0.4em] mb-2">{solution.name}</div>
                  <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-brand-navy leading-none tracking-tight">{solution.tagline}</h2>
                </div>
                <div className="text-left md:text-right space-y-2">
                  <div className="text-3xl font-bold text-brand-navy">{solution.price}</div>
                  <div className="text-sm font-bold text-brand-slate uppercase tracking-widest">Est. Delivery: {solution.duration}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20">
                {/* Left: Context */}
                <div className="lg:col-span-2 space-y-12">
                  <div className="space-y-6">
                    <p className="text-2xl font-medium text-brand-slate italic leading-relaxed">
                      "{solution.headline}"
                    </p>
                  </div>
                  
                  <div className="bg-brand-light/50 rounded-lg p-8 border border-blue-100 space-y-4">
                    <h4 className="font-bold text-brand-accent-text text-xs uppercase tracking-widest">Ideal Scenarios</h4>
                    <p className="text-sm text-brand-charcoal leading-relaxed font-medium">{solution.perfect}</p>
                  </div>

                  <div className="space-y-8">
                    <h4 className="flex items-center text-brand-navy font-bold text-sm uppercase tracking-widest border-b border-gray-100 pb-4">
                      <Clock size={16} className="mr-3 text-brand-accent-text" />
                      Engineering Timeline
                    </h4>
                    <div className="space-y-10 relative pl-4">
                      <div className="absolute left-3 top-2 bottom-2 w-[1px] bg-gray-100"></div>
                      {solution.process.map(([time, task, details], i) => (
                        <div key={i} className="relative pl-10">
                          <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-brand-blue ring-4 ring-white"></div>
                          <div className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest mb-1">{time}</div>
                          <div className="font-bold text-brand-navy text-sm mb-2">{task}</div>
                          <p className="text-xs text-brand-slate leading-relaxed">{details}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Deliverables */}
                <div className="lg:col-span-3 space-y-12">
                  <div className="bg-gray-50 rounded-lg p-10 md:p-12 space-y-10">
                    <div className="space-y-8">
                      <h4 className="flex items-center text-brand-navy font-bold text-sm uppercase tracking-widest border-b border-gray-200 pb-4">
                        <Package size={18} className="mr-3 text-brand-accent-text" />
                        System Deliverables
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-1 gap-6">
                        {solution.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start bg-white p-4 rounded-xl border border-gray-200/50 shadow-sm">
                            <CheckCircle2 size={20} className="text-brand-accent-text mt-0.5 mr-4 flex-shrink-0" />
                            <span className="text-sm font-bold text-brand-navy">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-8 pt-6 border-t border-gray-200">
                      <button 
                        onClick={() => setShowExclusions(!showExclusions)}
                        className="flex items-center text-gray-400 font-bold text-sm uppercase tracking-widest hover:text-brand-navy transition-colors"
                      >
                        <XCircle size={18} className="mr-3" />
                        Scope Exclusions
                        <ChevronRight size={14} className={cn("ml-2 transition-transform", showExclusions ? "rotate-90" : "")} />
                      </button>
                      
                      <AnimatePresence>
                        {showExclusions && (
                          <motion.ul 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="grid grid-cols-1 gap-4 overflow-hidden"
                          >
                            {solution.notIncluded.map((item, i) => (
                              <li key={i} className="flex items-center opacity-60">
                                <XCircle size={16} className="text-gray-300 mr-3 flex-shrink-0" />
                                <span className="text-xs text-brand-slate font-medium">{item}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="bg-brand-navy rounded-lg p-8 sm:p-12 text-white relative overflow-hidden shadow-sm">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-coral/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10 space-y-6">
                      <h3 className="text-3xl font-bold leading-tight">Begin this engagement</h3>
                      <p className="text-gray-400 text-lg">Contact us to discuss scope, timing, and whether this engagement is the right fit for your situation.</p>
                      <button
                        onClick={() => openBooking()}
                        className="w-full bg-brand-blue hover:bg-brand-charcoal text-white py-5 rounded-lg font-bold text-lg transition-all flex items-center justify-center group shadow-sm"
                      >
                        Schedule a Consultation <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>

      {/* Bottom Conversion */}
      <section className="section-spacing bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-light rounded-lg mb-4">
            <Search className="text-brand-accent-text" size={32} />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-brand-navy tracking-tight">Requirements that don't fit a <span className="text-brand-accent-text">standard scope?</span></h2>
          <p className="text-brand-slate text-xl max-w-2xl mx-auto leading-relaxed">
            For complex or multi-phase requirements, we provide custom advisory and full-scope engineering. Get in touch and we'll talk through what the right approach looks like.
          </p>
          <div className="pt-4">
            <button
              onClick={() => openBooking()}
              className="px-10 py-5 bg-brand-navy text-white rounded-lg font-bold text-lg hover:shadow-sm transition-all"
            >
              Schedule a Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
