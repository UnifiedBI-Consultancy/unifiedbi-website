import React from "react";
import { useOutletContext, Link } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion } from "framer-motion";
import { 
  Users, 
  Target, 
  Lightbulb, 
  ShieldCheck, 
  Globe, 
  Award,
  Zap,
  TrendingUp,
  Cpu,
  ArrowRight
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export function AboutPage() {
  useMeta("About", "UnifiedBI Consultancy helps organizations establish trustworthy data foundations, connect operational systems and turn information into measurable decisions.");
  const { openBooking } = useOutletContext();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="page-hero bg-brand-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#22314C_0%,transparent_50%)] opacity-30"></div>
        <div className="section-container relative">
          <motion.div 
            initial="initial"
            animate="animate"
            className="max-w-3xl space-y-6"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <span className="text-[10px] font-bold tracking-[0.3em] text-brand-accent-text uppercase">
                Our Narrative
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-[56px] lg:leading-[60px] font-display font-bold leading-[1.05] tracking-tight">
              Clarity from <span className="text-brand-accent-text">complexity.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl text-gray-400 leading-relaxed font-light">
              UnifiedBI Consultancy helps organizations establish trustworthy data foundations, connect operational systems, and turn information into measurable decisions. We bring data engineering, business intelligence, data science and digital transformation together in a single, practical consultancy approach.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision - High Density Cards */}
      <section className="section-spacing bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-white p-8 md:p-12 rounded-lg border border-gray-100 shadow-sm space-y-6"
            >
              <div className="w-14 h-14 bg-brand-light rounded-lg flex items-center justify-center text-brand-accent-text">
                <Target size={28} />
              </div>
              <h3 className="text-2xl font-bold text-brand-navy">Our Mission</h3>
              <p className="text-brand-slate leading-relaxed text-lg">
                Help organizations make better decisions through dependable data and practical engineering.
              </p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-white p-8 md:p-12 rounded-lg border border-gray-100 shadow-sm space-y-6"
            >
              <div className="w-14 h-14 bg-brand-light rounded-lg flex items-center justify-center text-brand-indigo">
                <Globe size={28} />
              </div>
              <h3 className="text-2xl font-bold text-brand-navy">Our Vision</h3>
              <p className="text-brand-slate leading-relaxed text-lg">
                Become a trusted data and digital transformation partner for growing enterprises.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Photo Banner */}
      <section className="relative h-72 md:h-[26rem] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80"
          alt="Illustrative photograph of a team discussing a project"
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/80 via-brand-navy/50 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="section-container">
            <div className="max-w-lg space-y-4">
              <p className="text-brand-accent-text text-[10px] font-bold uppercase tracking-[0.3em]">How We Work</p>
              <p className="text-white text-xl sm:text-2xl lg:text-3xl font-display font-bold leading-snug">
                "Strategy before engineering.<br className="hidden sm:block" /> People before systems."
              </p>
              <p className="text-white/60 text-sm">Embedded with your team from day one.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-spacing bg-gray-50">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="space-y-8">
              <h2 className="text-sm font-bold text-brand-accent-text uppercase tracking-widest">Our Philosophy</h2>
              <h3 className="text-2xl sm:text-3xl lg:text-5xl font-display font-bold text-brand-navy leading-tight">
                Strategy-First <br />Engineering.
              </h3>
              <div className="space-y-6 text-brand-slate text-lg leading-relaxed">
                <p>
                  We begin with the decision you need to make and the people who will use the solution. Together, we assess the current systems, agree on priorities and define what a useful outcome looks like.
                </p>
                <p>
                  We believe that "The simplest solution that solves the business problem" is always the superior architecture. Whether that's a sophisticated ML model or a robust SQL pipeline, our goal is performance, not complexity.
                </p>
              </div>
              <div className="pt-4">
                <button 
                  onClick={() => openBooking()}
                  className="inline-flex items-center font-bold text-brand-navy group"
                >
                  Consult with our Leadership <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <ShieldCheck />, title: "Integrity", desc: "Be clear about evidence, limitations and responsibility." },
                { icon: <Zap />, title: "Curiosity", desc: "Ask better questions before choosing a solution." },
                { icon: <Cpu />, title: "Precision", desc: "Use consistent definitions and test the details." },
                { icon: <Award />, title: "Accountability", desc: "Make ownership and next actions visible." },
                { icon: <Target />, title: "Usefulness", desc: "Build practical systems that help people act." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 sm:p-8 rounded-lg border border-gray-100 shadow-sm space-y-4">
                  <div className="text-brand-accent-text">{item.icon}</div>
                  <h4 className="font-bold text-brand-navy">{item.title}</h4>
                  <p className="text-xs text-brand-slate leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why We Are Different */}
      <section className="section-spacing bg-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
            <h2 className="text-sm font-bold text-brand-accent-text uppercase tracking-widest">Our Approach</h2>
            <h3 className="text-2xl sm:text-3xl lg:text-5xl font-display font-bold text-brand-navy">Why clients work with <span className="text-brand-accent-text">UnifiedBI Consultancy</span></h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                title: "Knowledge Transfer",
                body: "We don't create dependency. We upskill your team, document every line of code, and ensure your organization gains the capability to manage the systems we build."
              },
              {
                title: "Operational Velocity",
                body: "We agree on milestones, demonstrate progress and make the next action clear. Delivery timelines reflect your requirements and the state of your data."
              },
              {
                title: "Bespoke Engineering",
                body: "No generic templates. Every pipeline, warehouse, and model is architected specifically for your operational stack and future growth targets."
              }
            ].map((item, i) => (
              <div key={i} className="space-y-6 group">
                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-brand-accent-text group-hover:bg-brand-blue group-hover:text-white transition-all duration-200">
                  <TrendingUp size={24} />
                </div>
                <h4 className="text-xl font-bold text-brand-navy">{item.title}</h4>
                <p className="text-brand-slate leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="section-container">
          <div className="bg-brand-navy rounded-lg p-8 md:p-24 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#22314C_0%,transparent_50%)] opacity-20"></div>
            <div className="max-w-2xl mx-auto relative z-10 space-y-10">
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold leading-tight">Interested in working together?</h2>
              <p className="text-xl text-gray-400">We keep our client list deliberately small. If you're evaluating partners for a data infrastructure project, we're happy to have a direct conversation about fit.</p>
              <button
                onClick={() => openBooking()}
                className="px-10 py-5 bg-brand-blue hover:bg-brand-charcoal text-white rounded-lg font-bold text-lg transition-all shadow-sm shadow-blue-900/20"
              >
                Schedule a Conversation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
