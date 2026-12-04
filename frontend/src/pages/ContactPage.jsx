import React, { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, MapPin, Clock, ShieldCheck, ArrowRight, ChevronRight,
  CheckCircle2, BarChart3, Database, TrendingUp, MessageSquare,
  User, Building2, Phone, FileText, DollarSign, CalendarDays,
  Loader2, AlertCircle, Sparkles
} from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

// ── Animation variants ────────────────────────────────────────────────────────
const slideIn = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: -24 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
};

// ── Inquiry types ─────────────────────────────────────────────────────────────
const INQUIRY_TYPES = [
  { id: "general",     label: "General Inquiry",     icon: MessageSquare, color: "text-violet-500",  bg: "bg-violet-50",  ring: "ring-violet-300" },
  { id: "bi",          label: "BI & Dashboards",      icon: BarChart3,     color: "text-brand-accent-text",  bg: "bg-brand-light",    ring: "ring-blue-300" },
  { id: "engineering", label: "Data Engineering",     icon: Database,      color: "text-emerald-500", bg: "bg-emerald-50", ring: "ring-emerald-300" },
  { id: "ai",          label: "AI & Strategy",        icon: TrendingUp,    color: "text-amber-500",   bg: "bg-amber-50",   ring: "ring-amber-300" },
];

const BUDGETS = [
  { value: "under-15k",  label: "Under $15k" },
  { value: "15-50k",     label: "$15k – $50k" },
  { value: "50-150k",    label: "$50k – $150k" },
  { value: "150k+",      label: "$150k+" },
];

const TIMELINES = [
  { value: "asap",        label: "ASAP" },
  { value: "1-3-months",  label: "1–3 months" },
  { value: "3-6-months",  label: "3–6 months" },
  { value: "6-months+",   label: "6+ months" },
];

const FAQS = [
  {
    q: "How do you handle data security during a transition?",
    a: "We agree on data access, handling and security requirements before work begins. Controls depend on your environment and scope. Please do not include passwords, credentials or sensitive records in this public inquiry.",
  },
  {
    q: "What is your standard engagement timeline?",
    a: "Structured engagements like our BI dashboard package deliver in 14–21 days. Custom infrastructure projects typically follow a 12–16 week roadmap with bi-weekly milestones.",
  },
  {
    q: "Do you offer post-implementation support?",
    a: "Yes. Most clients transition into a 12-month monitoring and maintenance retainer (SLA-backed) to ensure model accuracy and pipeline health as the business scales.",
  },
  {
    q: "How does the engagement start?",
    a: "Every partnership begins with a mutual NDA and a 30-minute discovery briefing, followed by a technical audit to define the specific architectural requirements and ROI targets.",
  },
];

// ── FAQ accordion ─────────────────────────────────────────────────────────────
function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-6 flex justify-between items-center text-left group gap-4"
      >
        <span className="font-semibold text-brand-navy group-hover:text-brand-accent-text transition-colors text-sm sm:text-base">
          {question}
        </span>
        <div className={cn(
          "w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-200",
          open ? "bg-brand-navy border-brand-navy text-white" : "border-gray-200 text-brand-slate bg-white"
        )}>
          <ChevronRight size={14} className={cn("transition-transform duration-200", open ? "rotate-90" : "")} />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-brand-slate leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Input / Textarea helpers ──────────────────────────────────────────────────
function Field({ label, error, required, children }) {
  const id = `contact-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="flex items-center gap-1 text-sm font-medium text-brand-slate">
        {label}{required && <span className="text-brand-accent-text">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1 text-xs text-red-700 font-medium">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (err) => cn(
  "w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm outline-none transition-all",
  err
    ? "border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30"
    : "border-gray-200 focus:bg-white focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
);

// ── Main component ────────────────────────────────────────────────────────────
export function ContactPage() {
  useMeta("Contact", "Get in touch with UnifiedBI Consultancy. Tell us about your data challenge and we'll respond within one business day.");
  const { openBooking } = useOutletContext();

  // Multi-step form state (0 = inquiry type, 1 = details, 2 = challenge, 3 = success)
  const [step, setStep]       = useState(0);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const [form, setForm] = useState({
    inquiryType: "",
    name: "", email: "", company: "", phone: "",
    challenge: "", budget: "", timeline: "",
  });

  const [errors, setErrors] = useState({});

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: undefined }));
  };

  // ── Validation ────────────────────────────────────────────────────────────
  const validateStep = (s) => {
    const errs = {};
    if (s === 1) {
      if (!form.name.trim())  errs.name  = "Full name is required.";
      if (!form.email.trim()) errs.email = "Email address is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        errs.email = "Enter a valid email address.";
    }
    if (s === 2) {
      if (!form.challenge.trim() || form.challenge.trim().length < 20)
        errs.challenge = "Please describe your challenge (at least 20 characters).";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (!validateStep(step)) return;
    setStep(s => s + 1);
    setApiError(null);
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(2)) return;
    setLoading(true);
    setApiError(null);
    try {
      const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3001/api";
      const payload = {
        name:      form.name,
        email:     form.email,
        company:   form.company,
        phone:     form.phone,
        challenge: `[${form.inquiryType || "general"}] ${form.challenge}`,
        budget:    form.budget,
        timeline:  form.timeline,
      };
      const res = await fetch(`${baseUrl}/contact`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Submission failed. Please try again.");
      }
      setStep(3);
    } catch (err) {
      setApiError(err.message || "Something went wrong. Please try again or email us directly.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm({ inquiryType: "", name: "", email: "", company: "", phone: "", challenge: "", budget: "", timeline: "" });
    setErrors({});
    setApiError(null);
    setStep(0);
  };

  // ── Progress dots ─────────────────────────────────────────────────────────
  const STEPS = ["Type", "Details", "Challenge", "Done"];

  return (
    <div className="bg-white">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="page-hero bg-brand-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_0%,#2457A6_0%,transparent_55%)] opacity-25 pointer-events-none" />
        <div className="section-container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <Sparkles size={12} className="text-brand-accent-text" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-brand-accent-text uppercase">
                Strategic Consultation
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[60px] font-display font-bold leading-[1.05] tracking-tight">
              Start the <span className="text-brand-accent-text">Conversation.</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed font-light max-w-2xl mx-auto">
              Tell us about your data challenge. Our engineering leads will review your brief and respond within 24 business hours.
            </p>

            {/* Trust bar */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
              {[
                { icon: Clock,       text: "< 24hr response" },
                { icon: ShieldCheck, text: "NDA-ready" },
                { icon: CheckCircle2, text: "Practical, scoped advice" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-gray-400">
                  <Icon size={15} className="text-brand-accent-text" />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <section className="section-spacing">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 items-start">

            {/* ── Sidebar ─────────────────────────────────────────────────── */}
            <div className="lg:col-span-1 space-y-10 lg:sticky lg:top-28">

              <div className="space-y-6">
                <h3 className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest">Reach Us Directly</h3>
                {[
                  { icon: Mail,    label: "Enquiries", value: "info@unifiedbiconsultancy.com", href: "mailto:info@unifiedbiconsultancy.com" },
                  { icon: MapPin,  label: "Global HQ",  value: "Nairobi, Kenya · Serving EMEA & Americas" },
                  { icon: Clock,   label: "Response",   value: "Within 24 business hours" },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4 group">
                    <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-brand-accent-text group-hover:bg-brand-blue group-hover:text-white transition-all flex-shrink-0">
                      <Icon size={17} />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{label}</span>
                      {href ? (
                        <a href={href} className="text-sm font-semibold text-brand-navy hover:text-brand-accent-text transition-colors">{value}</a>
                      ) : (
                        <span className="text-sm font-semibold text-brand-navy">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Prefer a call? */}
              <div className="bg-brand-navy rounded-lg p-8 text-white space-y-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-coral/20 rounded-full blur-3xl pointer-events-none" />
                <h4 className="text-lg font-bold relative z-10">Prefer a live call?</h4>
                <p className="text-sm text-gray-400 relative z-10 leading-relaxed">
                  Schedule a free 30-minute discovery session with one of our engineering leads.
                </p>
                <button
                  onClick={() => openBooking()}
                  className="w-full py-3.5 bg-brand-blue hover:bg-brand-charcoal text-white rounded-xl font-bold text-sm transition-all shadow-lg relative z-10 flex items-center justify-center gap-2"
                >
                  <CalendarDays size={15} />
                  Schedule a Consultation
                </button>
              </div>

              <div className="flex items-center gap-2 text-brand-slate text-xs">
                <ShieldCheck size={15} className="text-emerald-500" />
                <span>NDA available at first meeting. No commitment required.</span>
              </div>
            </div>

            {/* ── Form card ───────────────────────────────────────────────── */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-100 rounded-lg shadow-sm shadow-gray-200/60 overflow-hidden">

                {/* Progress header (hidden on success) */}
                {step < 3 && (
                  <div className="px-8 pt-8 pb-6 border-b border-gray-100 bg-gray-50/50">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-display font-bold text-brand-navy">Submit a Brief</h2>
                      <span className="text-xs font-bold text-brand-slate">Step {step + 1} of 3</span>
                    </div>
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map(i => (
                        <div
                          key={i}
                          className={cn(
                            "h-1.5 flex-1 rounded-full transition-all duration-200",
                            i <= step ? "bg-brand-blue" : "bg-gray-200"
                          )}
                        />
                      ))}
                    </div>
                    <div className="flex gap-1.5 mt-1.5">
                      {["Inquiry type", "Your details", "The challenge"].map((label, i) => (
                        <span key={i} className={cn(
                          "flex-1 text-[9px] font-bold uppercase tracking-widest text-center transition-colors",
                          i <= step ? "text-brand-accent-text" : "text-gray-300"
                        )}>{label}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-8 md:p-12">
                  <AnimatePresence mode="wait">

                    {/* ── Step 0: Inquiry type ───────────────────────────── */}
                    {step === 0 && (
                      <motion.div key="step0" {...slideIn} className="space-y-8">
                        <div>
                          <p className="text-sm text-brand-slate">Select the area that best describes your needs.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {INQUIRY_TYPES.map(({ id, label, icon: Icon, color, bg }) => {
                            const active = form.inquiryType === id;
                            return (
                              <button
                                key={id}
                                onClick={() => set("inquiryType", id)}
                                className={cn(
                                  "text-left p-5 rounded-lg border-2 transition-all duration-200 group",
                                  active
                                    ? "border-brand-blue bg-brand-light/60 ring-2 ring-brand-blue/20"
                                    : "border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50"
                                )}
                              >
                                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all", active ? "bg-brand-blue" : bg)}>
                                  <Icon size={18} className={active ? "text-white" : color} />
                                </div>
                                <span className={cn("text-sm font-bold block", active ? "text-brand-navy" : "text-brand-charcoal")}>
                                  {label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <button
                          onClick={next}
                          className="w-full py-4 bg-brand-navy text-white rounded-lg font-bold text-sm hover:bg-brand-charcoal transition-all flex items-center justify-center gap-2 shadow-lg"
                        >
                          Continue <ArrowRight size={16} />
                        </button>
                        <p className="text-center text-xs text-gray-400">
                          Not sure?{" "}
                          <button onClick={next} className="text-brand-accent-text font-bold hover:underline">
                            Skip and continue
                          </button>
                        </p>
                      </motion.div>
                    )}

                    {/* Step 1: Personal details */}
                    {step === 1 && (
                      <motion.div key="step1" {...slideIn} className="space-y-8">
                        <div>
                          <h3 className="text-2xl font-bold text-brand-navy mb-1">About you</h3>
                          <p className="text-sm text-brand-slate">So we know who we are speaking with.</p>
                        </div>
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <Field label="Full Name" required error={errors.name}>
                              <div className="relative">
                                <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                  id="contact-full-name"
                                  autoComplete="name"
                                  aria-required="true"
                                  aria-invalid={!!errors.name}
                                  aria-describedby={errors.name ? "contact-full-name-error" : undefined}
                                  type="text"
                                  className={cn(inputCls(errors.name), "pl-10")}
                                  placeholder="Jane Muthoni"
                                  value={form.name}
                                  onChange={e => set("name", e.target.value)}
                                />
                              </div>
                            </Field>
                            <Field label="Business Email" required error={errors.email}>
                              <div className="relative">
                                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                  id="contact-business-email"
                                  autoComplete="email"
                                  aria-required="true"
                                  aria-invalid={!!errors.email}
                                  aria-describedby={errors.email ? "contact-business-email-error" : undefined}
                                  type="email"
                                  className={cn(inputCls(errors.email), "pl-10")}
                                  placeholder="jane@company.com"
                                  value={form.email}
                                  onChange={e => set("email", e.target.value)}
                                />
                              </div>
                            </Field>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <Field label="Organisation">
                              <div className="relative">
                                <Building2 size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                  id="contact-organisation"
                                  autoComplete="organization"
                                  type="text"
                                  className={cn(inputCls(), "pl-10")}
                                  placeholder="Acme Ltd"
                                  value={form.company}
                                  onChange={e => set("company", e.target.value)}
                                />
                              </div>
                            </Field>
                            <Field label="Phone / WhatsApp">
                              <div className="relative">
                                <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                  id="contact-phone-whatsapp"
                                  autoComplete="tel"
                                  type="tel"
                                  className={cn(inputCls(), "pl-10")}
                                  placeholder="+254 700 000 000"
                                  value={form.phone}
                                  onChange={e => set("phone", e.target.value)}
                                />
                              </div>
                            </Field>
                          </div>
                        </div>
                        <div className="flex gap-3 pt-2">
                          <button
                            onClick={() => setStep(0)}
                            className="px-6 py-4 border border-gray-200 rounded-lg font-bold text-sm text-brand-slate hover:bg-gray-50 transition-all"
                          >
                            Back
                          </button>
                          <button
                            onClick={next}
                            className="flex-1 py-4 bg-brand-navy text-white rounded-lg font-bold text-sm hover:bg-brand-charcoal transition-all flex items-center justify-center gap-2 shadow-lg"
                          >
                            Continue <ArrowRight size={16} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Challenge */}
                    {step === 2 && (
                      <motion.div key="step2" {...slideIn} className="space-y-8">
                        <div>
                          <h3 className="text-2xl font-bold text-brand-navy mb-1">Your challenge</h3>
                          <p className="text-sm text-brand-slate">Help us understand what you are trying to solve.</p>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-8">
                          <Field label="Describe your data challenge" required error={errors.challenge}>
                            <div className="relative">
                              <FileText size={15} className="absolute left-4 top-4 text-gray-400" />
                              <textarea
                                id="contact-describe-your-data-challenge"
                                aria-required="true"
                                aria-invalid={!!errors.challenge}
                                aria-describedby={errors.challenge ? "contact-describe-your-data-challenge-error" : undefined}
                                rows={5}
                                className={cn(inputCls(errors.challenge), "pl-10 resize-none")}
                                placeholder="We have data across 6 spreadsheets and no single source of truth..."
                                value={form.challenge}
                                onChange={e => set("challenge", e.target.value)}
                              />
                              <span className={cn(
                                "absolute bottom-3 right-4 text-[10px] font-bold",
                                form.challenge.length < 20 ? "text-brand-slate" : "text-emerald-700"
                              )}>
                                {form.challenge.length} chars
                              </span>
                            </div>
                          </Field>

                          <div className="space-y-3">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-1">
                              <DollarSign size={11} /> Budget Range
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {BUDGETS.map(({ value, label }) => (
                                <button
                                  type="button"
                                  key={value}
                                  onClick={() => set("budget", form.budget === value ? "" : value)}
                                  className={cn(
                                    "py-2.5 px-3 rounded-xl text-xs font-bold border-2 transition-all",
                                    form.budget === value
                                      ? "border-brand-blue bg-brand-light text-brand-navy"
                                      : "border-gray-200 text-brand-slate hover:border-gray-300 bg-white"
                                  )}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-1">
                              <CalendarDays size={11} /> Ideal Timeline
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {TIMELINES.map(({ value, label }) => (
                                <button
                                  type="button"
                                  key={value}
                                  onClick={() => set("timeline", form.timeline === value ? "" : value)}
                                  className={cn(
                                    "py-2 px-4 rounded-full text-xs font-bold border-2 transition-all",
                                    form.timeline === value
                                      ? "border-brand-blue bg-brand-light text-brand-navy"
                                      : "border-gray-200 text-brand-slate hover:border-gray-300 bg-white"
                                  )}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>

                          {apiError && (
                            <div role="alert" className="p-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-700 flex items-start gap-2">
                              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                              {apiError}
                            </div>
                          )}

                          <p className="text-xs text-brand-slate leading-relaxed">
                            Please do not include passwords or sensitive records. We use these details to respond to your inquiry.
                            Read our <Link to="/privacy" className="text-brand-accent-text underline">privacy policy</Link>.
                          </p>
                          <div className="flex gap-3 pt-2">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="px-6 py-4 border border-gray-200 rounded-lg font-bold text-sm text-brand-slate hover:bg-gray-50 transition-all"
                            >
                              Back
                            </button>
                            <button
                              type="submit"
                              disabled={loading}
                              className="flex-1 py-4 bg-brand-navy text-white rounded-lg font-bold text-sm hover:bg-brand-charcoal transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
                            >
                              {loading ? (
                                <><Loader2 size={17} className="animate-spin" /> Sending...</>
                              ) : (
                                <><ArrowRight size={17} /> Submit Brief</>
                              )}
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}

                    {/* Step 3: Success */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="py-6 text-center space-y-8"
                      >
                        <div className="w-20 h-20 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto">
                          <CheckCircle2 size={40} className="text-emerald-500" />
                        </div>
                        <div className="space-y-3" role="status">
                          <h2 className="text-3xl font-display font-bold text-brand-navy">Brief Received.</h2>
                          <p className="text-brand-slate max-w-sm mx-auto leading-relaxed">
                            Our team will review your submission and reach out to <strong className="text-brand-navy">{form.email}</strong> within 24 business hours.
                          </p>
                        </div>

                        <div className="text-left bg-gray-50 rounded-lg p-6 space-y-4 max-w-sm mx-auto">
                          <h4 className="text-xs font-bold text-brand-accent-text uppercase tracking-widest">What happens next</h4>
                          {[
                            ["Within 24 hrs", "Our team reviews your brief"],
                            ["Discovery call", "30-min scoping session with an engineering lead"],
                            ["Proposal", "Fixed-scope, fixed-price proposal delivered"],
                          ].map(([time, desc], i) => (
                            <div key={i} className="flex gap-3 items-start">
                              <div className="w-6 h-6 rounded-full bg-brand-coral/10 text-brand-accent-text text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                                {i + 1}
                              </div>
                              <div>
                                <span className="text-[10px] font-bold text-brand-accent-text uppercase tracking-wider">{time}</span>
                                <p className="text-xs text-brand-slate mt-0.5">{desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                          <button
                            onClick={() => openBooking()}
                            className="px-6 py-3.5 bg-brand-blue text-white rounded-xl font-bold text-sm hover:bg-brand-charcoal transition-all flex items-center justify-center gap-2"
                          >
                            <CalendarDays size={15} />
                            Schedule a Consultation
                          </button>
                          <button
                            onClick={reset}
                            className="px-6 py-3.5 border border-gray-200 text-brand-slate rounded-xl font-bold text-sm hover:bg-gray-50 transition-all"
                          >
                            Submit another brief
                          </button>
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-spacing bg-gray-50">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="space-y-5">
              <span className="text-[10px] font-bold text-brand-accent-text uppercase tracking-widest">FAQ</span>
              <h3 className="text-3xl font-display font-bold text-brand-navy leading-tight">
                Common <br />Questions
              </h3>
              <p className="text-brand-slate text-sm leading-relaxed">
                Transparency is the foundation of our engineering partnerships.
              </p>
              <button
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-accent-text hover:underline"
              >
                Still have questions? Book a call <ArrowRight size={14} />
              </button>
            </div>
            <div className="lg:col-span-2">
              {FAQS.map((faq, i) => (
                <FaqItem key={i} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
