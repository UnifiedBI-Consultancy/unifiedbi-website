import React, { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, Clock, Star, Sparkles, ChevronRight, RotateCcw } from "lucide-react";
import { PRODUCTS } from "../data/products";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const WIZARD_QUESTIONS = [
  {
    q: "What's your primary goal right now?",
    options: [
      { label: "Understand my data landscape", tag: "audit" },
      { label: "Get real-time executive dashboards", tag: "pulse" },
      { label: "Automate data pipelines", tag: "flow" },
      { label: "Prepare for AI or ML adoption", tag: "ready" },
    ]
  },
  {
    q: "How mature is your current data infrastructure?",
    options: [
      { label: "Spreadsheets & manual reports", tag: "audit" },
      { label: "Some BI tools, no unified source", tag: "pulse" },
      { label: "Siloed databases, manual ETL", tag: "flow" },
      { label: "Structured data, need governance", tag: "shield" },
    ]
  },
  {
    q: "What's your timeline to see results?",
    options: [
      { label: "ASAP — 1 to 2 weeks", tag: "audit" },
      { label: "2 to 3 weeks", tag: "pulse" },
      { label: "Within a month", tag: "flow" },
      { label: "Willing to invest 6+ weeks", tag: "ready" },
    ]
  }
];

const PRODUCT_MATCH = {
  audit: "audit360", pulse: "pulse", flow: "flow", ready: "ready", shield: "shield"
};

function ProductWizard({ products, onBook }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [open, setOpen] = useState(false);

  const handleAnswer = (tag) => {
    const next = [...answers, tag];
    setAnswers(next);
    if (next.length < WIZARD_QUESTIONS.length) {
      setStep(step + 1);
    }
  };

  const reset = () => { setStep(0); setAnswers([]); };

  const recommendation = answers.length === WIZARD_QUESTIONS.length
    ? products.find(p => p.id === PRODUCT_MATCH[answers[answers.length - 1]] || p.id === PRODUCT_MATCH[answers[0]])
    : null;

  return (
    <div className="w-full max-w-4xl mx-auto bg-brand-canvas border border-brand-border rounded-lg p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue text-white rounded-xl flex items-center justify-center">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="font-bold text-brand-navy">Find Your Fit</h3>
            <p className="text-xs text-brand-slate">3-question product match</p>
          </div>
        </div>
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="px-5 py-2.5 bg-brand-blue text-white rounded-xl text-sm font-bold hover:bg-brand-charcoal transition-all flex items-center gap-2"
          >
            Start <ChevronRight size={16} />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {open && answers.length < WIZARD_QUESTIONS.length && (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex gap-1 mb-6">
              {WIZARD_QUESTIONS.map((_, i) => (
                <div key={i} className={`flex-1 h-1 rounded-full transition-all ${i <= step ? "bg-brand-blue" : "bg-blue-100"}`} />
              ))}
            </div>
            <p className="text-sm text-brand-slate font-medium mb-1">Question {step + 1} of {WIZARD_QUESTIONS.length}</p>
            <h4 className="text-lg font-bold text-brand-navy mb-6">{WIZARD_QUESTIONS[step].q}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WIZARD_QUESTIONS[step].options.map((opt) => (
                <button
                  key={opt.tag}
                  onClick={() => handleAnswer(opt.tag)}
                  className="text-left px-5 py-4 bg-white rounded-xl border border-blue-100 text-sm font-medium text-brand-navy hover:border-brand-blue hover:shadow-md transition-all"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {open && recommendation && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-white rounded-lg p-6 border border-blue-100"
          >
            <div
              className="w-16 h-16 rounded-lg flex items-center justify-center text-2xl shrink-0"
              style={{ background: `color-mix(in srgb, ${recommendation.color} 10%, transparent)` }}
            >
              {recommendation.icon}
            </div>
            <div className="flex-grow min-w-0">
              <p className="text-xs font-bold text-brand-accent-text uppercase tracking-widest mb-1">Your Best Match</p>
              <h4 className="text-xl font-bold text-brand-navy">{recommendation.name}</h4>
              <p className="text-sm text-brand-slate mt-1">{recommendation.tagline}</p>
              <p className="text-sm font-bold text-brand-navy mt-1">{recommendation.price} · {recommendation.duration}</p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <button
                onClick={() => onBook(recommendation.name)}
                className="px-5 py-2.5 bg-brand-navy text-white rounded-xl text-sm font-bold hover:bg-brand-charcoal transition-all"
              >
                Book Discovery Call
              </button>
              <Link
                to={`/products/${recommendation.id}`}
                className="px-5 py-2.5 border border-gray-200 text-brand-navy rounded-xl text-sm font-semibold hover:border-brand-blue text-center transition-all"
              >
                See Details
              </Link>
              <button onClick={reset} className="flex items-center justify-center gap-1 text-xs text-gray-400 hover:text-brand-navy transition-colors mt-1">
                <RotateCcw size={12} /> Retake quiz
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } }
};

export function ProductsPage() {
  useMeta("Structured Engagements", "Five fixed-scope, fixed-price data engagements: DataAudit360, DataPulse, DataFlow, DataReady, and DataShield. Clear deliverables and defined timelines.");
  const { openBooking } = useOutletContext();

  return (
    <div className="bg-white min-h-screen">

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="page-hero bg-brand-light border-b border-brand-border">
        <div className="section-container text-center">
          <motion.div {...fadeInUp} className="space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-light text-brand-accent-text rounded-full text-xs font-bold uppercase tracking-widest">
              <Star size={14} fill="currentColor" />
              Fixed-Scope · Fixed-Price · Clear Deliverables
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold text-brand-navy leading-tight">
              Structured Engagements
            </h1>
            <p className="text-xl text-brand-slate leading-relaxed">
              Five fixed-scope engagements designed around the most common data infrastructure needs in mid-market organisations.
              Defined scope, fixed price, and a predictable timeline for every engagement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Product Wizard ────────────────────────────────────────────────── */}
      <section className="pt-14 sm:pt-16 lg:pt-20">
        <div className="section-container">
          <ProductWizard products={PRODUCTS} onBook={openBooking} />
        </div>
      </section>

      {/* ── Product Grid ──────────────────────────────────────────────────── */}
      <section className="section-spacing">
        <div className="section-container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onBook={() => openBooking(product.name)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Bottom CTA ────────────────────────────────────────────────────── */}
      <section className="section-spacing bg-brand-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white leading-tight">
            Not sure which engagement fits?
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Schedule a 30-minute call. We'll listen to your situation and be direct about which starting point makes sense — or whether a custom scope is more appropriate.
          </p>
          <button
            onClick={() => openBooking()}
            className="px-10 py-5 bg-brand-blue text-white rounded-lg font-bold text-lg shadow-sm hover:scale-105 transition-all"
          >
            Schedule a Consultation
          </button>
        </div>
      </section>

    </div>
  );
}

function ProductCard({ product, onBook }) {
  return (
    <motion.div
      variants={fadeInUp}
      className={`relative flex flex-col bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-sm transition-all duration-200 group ${
        product.popular
          ? "border-brand-blue ring-2 ring-brand-blue/20"
          : "border-gray-100"
      }`}
    >
      {product.badge && (
        <div className="absolute top-5 right-5 px-3 py-1 bg-brand-blue text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
          {product.badge}
        </div>
      )}

      {/* Card Header */}
      <div className="p-8 pb-6 border-b border-gray-50">
        <div className="flex items-center gap-4 mb-5">
          <div
            className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl shadow-sm"
            style={{ background: `color-mix(in srgb, ${product.color} 10%, transparent)` }}
          >
            {product.icon}
          </div>
          <div>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">
              {product.tagline}
            </div>
            <h3 className="text-xl font-display font-bold text-brand-navy">
              {product.name}
            </h3>
          </div>
        </div>
        <p className="text-sm text-brand-slate leading-relaxed">{product.headline}</p>
      </div>

      {/* Pricing */}
      <div className="px-8 py-6 border-b border-gray-50">
        <div className="flex items-end gap-2 mb-1">
          <span className="text-xl sm:text-2xl lg:text-4xl font-display font-bold text-brand-navy">{product.price}</span>
        </div>
        {product.priceNote && (
          <p className="text-xs text-gray-400">{product.priceNote}</p>
        )}
        <div className="flex items-center gap-1.5 mt-3 text-xs font-medium text-brand-slate">
          <Clock size={13} className="text-brand-accent-text" />
          {product.duration}
        </div>
      </div>

      {/* Deliverables preview */}
      <div className="px-8 py-6 flex-grow">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
          What you get
        </p>
        <ul className="space-y-2.5">
          {product.deliverables.slice(0, 5).map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-500" />
              <span className="text-sm text-brand-navy leading-snug">{item}</span>
            </li>
          ))}
          {product.deliverables.length > 5 && (
            <li className="text-xs text-brand-accent-text font-semibold pl-6">
              +{product.deliverables.length - 5} more included
            </li>
          )}
        </ul>
      </div>

      {/* Actions */}
      <div className="px-8 pb-8 pt-4 space-y-3">
        <button
          onClick={onBook}
          className="w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.02] active:scale-100"
          style={{ background: product.color }}
        >
          {product.cta}
        </button>
        <Link
          to={`/products/${product.id}`}
          className="w-full py-3 rounded-xl font-semibold text-sm border border-gray-200 text-brand-navy hover:border-brand-blue hover:text-brand-accent-text transition-colors flex items-center justify-center gap-2"
        >
          Full Details <ArrowRight size={14} />
        </Link>
      </div>
    </motion.div>
  );
}
