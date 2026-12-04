import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Calendar as CalendarIcon, Clock, CheckCircle2,
  ChevronLeft, ChevronRight, Loader2, User, Mail,
  Building2, Phone, FileText, AlertCircle, ExternalLink
} from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

// ── Animation variants ────────────────────────────────────────────────────────
const slide = (dir = 1) => ({
  initial:    { opacity: 0, x: 32 * dir },
  animate:    { opacity: 1, x: 0 },
  exit:       { opacity: 0, x: -32 * dir },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
});

// ── Constants ─────────────────────────────────────────────────────────────────
const MONTHS      = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_SHORT  = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const TIMES = [
  "9:00 AM","9:30 AM","10:00 AM","10:30 AM",
  "11:00 AM","11:30 AM","2:00 PM","2:30 PM",
  "3:00 PM","3:30 PM","4:00 PM","4:30 PM",
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatDate(year, month, day) {
  if (!day) return "";
  return new Date(year, month, day).toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
}

function googleCalLink({ name, email }) {
  const base = "https://calendar.google.com/calendar/render?action=TEMPLATE";
  const title = encodeURIComponent("Discovery Call – UnifiedBI Consultancy");
  const details = encodeURIComponent(`Booked by ${name} (${email})\nUnifiedBI Consultancy discovery call.`);
  return `${base}&text=${title}&details=${details}`;
}

// ── Field wrapper ─────────────────────────────────────────────────────────────
function Field({ label, error, required, children }) {
  const id = `booking-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-brand-slate">
        {label}{required && <span className="text-brand-accent-text ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1 text-xs text-red-700 font-medium">
          <AlertCircle size={11} />{error}
        </p>
      )}
    </div>
  );
}

const inputCls = (err) => cn(
  "w-full bg-gray-50 border rounded-xl px-4 py-3 text-sm outline-none transition-all",
  err
    ? "border-red-300 focus:ring-2 focus:ring-red-100"
    : "border-gray-200 focus:bg-white focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
);

// ── Main component ────────────────────────────────────────────────────────────
export function BookingPage({ onClose, subject }) {
  const today = new Date();

  const [calYear,  setCalYear]  = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selDay,   setSelDay]   = useState(null);
  const [selTime,  setSelTime]  = useState(null);
  const [step,     setStep]     = useState(1);
  const [dir,      setDir]      = useState(1);   // slide direction
  const [visible,  setVisible]  = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [apiError, setApiError] = useState(null);

  const [form, setForm] = useState(() => ({ name: "", email: "", company: "", phone: "", challenge: subject || "" }));
  const [errors, setErrors] = useState({});
  const dialogRef = useRef(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const controls = () => [...dialogRef.current.querySelectorAll('button:not(:disabled), input, textarea, a[href]')];
    controls()[0]?.focus();
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const items = controls();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  const handleClose = () => { setVisible(false); setTimeout(onClose, 280); };

  const setField = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: undefined }));
  };

  // ── Calendar helpers ──────────────────────────────────────────────────────
  const daysInMonth   = new Date(calYear, calMonth + 1, 0).getDate();
  const firstWeekday  = (new Date(calYear, calMonth, 1).getDay() + 6) % 7; // Mon=0

  const isSelectable = (d) => {
    const date = new Date(calYear, calMonth, d);
    const now  = new Date(); now.setHours(0, 0, 0, 0);
    return date >= now && date.getDay() !== 0 && date.getDay() !== 6;
  };

  const isToday = (d) => {
    return calYear === today.getFullYear() &&
           calMonth === today.getMonth() &&
           d === today.getDate();
  };

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
    else setCalMonth(m => m - 1);
    setSelDay(null);
  };

  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
    else setCalMonth(m => m + 1);
    setSelDay(null);
  };

  const formattedDate = formatDate(calYear, calMonth, selDay);

  // ── Step navigation ───────────────────────────────────────────────────────
  const goTo = (s, direction = 1) => { setDir(direction); setStep(s); setApiError(null); };

  // ── Validate step 3 ───────────────────────────────────────────────────────
  const validate = () => {
    const errs = {};
    if (!form.name.trim())  errs.name  = "Full name is required.";
    if (!form.email.trim()) errs.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:3001/api"}/booking`,
        {
          method:  "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name:      form.name,
            email:     form.email,
            company:   form.company,
            phone:     form.phone,
            challenge: form.challenge,
            date:      formattedDate,
            time:      selTime,
          }),
        }
      );
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Could not schedule the call. Please try again.");
      }
      goTo(4, 1);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      className={cn(
        "fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4",
        "bg-brand-navy/50 backdrop-blur-sm transition-opacity duration-280",
        visible ? "opacity-100" : "opacity-0"
      )}
      onClick={handleClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className={cn(
          "bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-lg shadow-sm overflow-hidden",
          "transition-all duration-200 max-h-[92vh] flex flex-col",
          visible ? "translate-y-0 scale-100" : "translate-y-8 scale-[0.98]"
        )}
      >

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50/60 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-coral/10 rounded-xl flex items-center justify-center">
              <CalendarIcon size={17} className="text-brand-accent-text" />
            </div>
            <div>
              <h3 id="booking-title" className="font-display font-bold text-brand-navy text-base leading-tight">
                Schedule a Consultation
              </h3>
              <p className="text-[11px] text-brand-slate">
                {subject ? `Re: ${subject} · ` : ""}30 min · No obligation
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-11 h-11 rounded-full hover:bg-gray-200 flex items-center justify-center text-brand-slate transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* ── Progress bar ───────────────────────────────────────────────── */}
        {step < 4 && (
          <div className="px-6 pt-5 pb-1 flex-shrink-0">
            <div className="flex gap-1.5 mb-1">
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-all duration-200",
                    i < step ? "bg-brand-blue" :
                    i === step ? "bg-brand-blue/40" : "bg-gray-100"
                  )}
                />
              ))}
            </div>
            <div className="flex gap-1.5">
              {["Pick a date", "Pick a time", "Your details"].map((label, i) => (
                <span key={i} className={cn(
                  "flex-1 text-center text-[9px] font-bold uppercase tracking-wider transition-colors",
                  i + 1 === step ? "text-brand-accent-text" :
                  i + 1 < step  ? "text-brand-accent-text/60" : "text-gray-300"
                )}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── Scrollable body ─────────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-6 py-6">
            <AnimatePresence mode="wait" custom={dir}>

              {/* ── Step 1: Calendar ─────────────────────────────────────── */}
              {step === 1 && (
                <motion.div key="s1" {...slide(dir)}>
                  <div className="flex items-center justify-between mb-5">
                    <h4 className="text-lg font-bold text-brand-navy">Select a date</h4>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={prevMonth}
                        aria-label="Previous month"
                        className="w-11 h-11 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors text-brand-slate"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <span className="text-sm font-bold text-brand-navy w-32 text-center">
                        {MONTHS[calMonth]} {calYear}
                      </span>
                      <button
                        onClick={nextMonth}
                        aria-label="Next month"
                        className="w-11 h-11 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors text-brand-slate"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Day-of-week headers */}
                  <div className="grid grid-cols-7 mb-2">
                    {DAYS_SHORT.map(d => (
                      <div key={d} className="text-center text-[10px] font-bold text-gray-400 uppercase py-1">
                        {d}
                      </div>
                    ))}
                  </div>

                  {/* Calendar grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstWeekday }).map((_, i) => (
                      <div key={`blank-${i}`} />
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const d         = i + 1;
                      const selectable = isSelectable(d);
                      const selected  = selDay === d;
                      const todayMark = isToday(d);

                      return (
                        <button
                          key={d}
                          onClick={() => selectable && setSelDay(d)}
                          disabled={!selectable}
                          className={cn(
                            "aspect-square rounded-xl text-sm font-medium transition-all duration-150 relative",
                            selected
                              ? "bg-brand-blue text-white shadow-md shadow-blue-200 scale-105"
                              : selectable
                              ? "hover:bg-brand-light text-brand-navy hover:text-brand-accent-text"
                              : "text-gray-300 cursor-not-allowed"
                          )}
                        >
                          {d}
                          {todayMark && !selected && (
                            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-blue" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[11px] text-gray-400">
                    <Clock size={12} className="text-brand-accent-text" />
                    Timezone: <strong className="text-brand-slate">EAT (UTC+3)</strong>
                    <span className="ml-auto">Weekdays only</span>
                  </div>

                  <AnimatePresence>
                    {selDay && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="mt-6 flex items-center justify-between bg-brand-light rounded-lg px-5 py-4"
                      >
                        <div>
                          <p className="text-[10px] font-bold text-brand-accent-text uppercase tracking-wider mb-0.5">Selected</p>
                          <p className="text-sm font-bold text-brand-navy">{formattedDate}</p>
                        </div>
                        <button
                          onClick={() => goTo(2, 1)}
                          className="bg-brand-blue hover:bg-brand-charcoal text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 shadow-md"
                        >
                          Next <ChevronRight size={15} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Step 2: Time picker */}
              {step === 2 && (
                <motion.div key="s2" {...slide(dir)}>
                  <button
                    onClick={() => goTo(1, -1)}
                    className="flex items-center gap-1 text-xs text-brand-accent-text font-bold mb-5 hover:underline"
                  >
                    <ChevronLeft size={14} /> Back to calendar
                  </button>

                  <h4 className="text-lg font-bold text-brand-navy mb-1">Select a time</h4>
                  <p className="text-sm text-brand-slate mb-6">
                    {formattedDate} <span className="font-semibold text-brand-navy">EAT (UTC+3)</span>
                  </p>

                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {TIMES.map(t => (
                      <button
                        key={t}
                        onClick={() => setSelTime(t)}
                        className={cn(
                          "py-3 rounded-xl text-xs sm:text-sm font-semibold border-2 transition-all min-h-[44px]",
                          selTime === t
                            ? "bg-brand-blue border-brand-blue text-white shadow-md"
                            : "bg-white border-gray-200 text-brand-charcoal hover:border-brand-blue hover:bg-brand-light"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {selTime && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="mt-6 flex items-center justify-between bg-brand-light rounded-lg px-5 py-4"
                      >
                        <div>
                          <p className="text-[10px] font-bold text-brand-accent-text uppercase tracking-wider mb-0.5">Selected slot</p>
                          <p className="text-sm font-bold text-brand-navy">{selTime} &middot; {formattedDate}</p>
                        </div>
                        <button
                          onClick={() => goTo(3, 1)}
                          className="bg-brand-blue hover:bg-brand-charcoal text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 shadow-md"
                        >
                          Next <ChevronRight size={15} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Step 3: Contact details */}
              {step === 3 && (
                <motion.div key="s3" {...slide(dir)}>
                  <button
                    onClick={() => goTo(2, -1)}
                    className="flex items-center gap-1 text-xs text-brand-accent-text font-bold mb-5 hover:underline"
                  >
                    <ChevronLeft size={14} /> Back to times
                  </button>

                  <h4 className="text-lg font-bold text-brand-navy mb-1">Almost done</h4>
                  <p className="text-sm text-brand-slate mb-6">
                    {selTime} &middot; {formattedDate}
                  </p>

                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Full Name" required error={errors.name}>
                        <div className="relative">
                          <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            id="booking-full-name"
                            autoComplete="name"
                            aria-required="true"
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? "booking-full-name-error" : undefined}
                            type="text"
                            className={cn(inputCls(errors.name), "pl-9")}
                            placeholder="Jane Muthoni"
                            value={form.name}
                            onChange={e => setField("name", e.target.value)}
                          />
                        </div>
                      </Field>
                      <Field label="Business Email" required error={errors.email}>
                        <div className="relative">
                          <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            id="booking-business-email"
                            autoComplete="email"
                            aria-required="true"
                            aria-invalid={!!errors.email}
                            aria-describedby={errors.email ? "booking-business-email-error" : undefined}
                            type="email"
                            className={cn(inputCls(errors.email), "pl-9")}
                            placeholder="jane@company.com"
                            value={form.email}
                            onChange={e => setField("email", e.target.value)}
                          />
                        </div>
                      </Field>
                      <Field label="Company">
                        <div className="relative">
                          <Building2 size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            id="booking-company"
                            autoComplete="organization"
                            type="text"
                            className={cn(inputCls(), "pl-9")}
                            placeholder="Acme Ltd"
                            value={form.company}
                            onChange={e => setField("company", e.target.value)}
                          />
                        </div>
                      </Field>
                      <Field label="Phone / WhatsApp">
                        <div className="relative">
                          <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            id="booking-phone-whatsapp"
                            autoComplete="tel"
                            type="tel"
                            className={cn(inputCls(), "pl-9")}
                            placeholder="+254 700 000 000"
                            value={form.phone}
                            onChange={e => setField("phone", e.target.value)}
                          />
                        </div>
                      </Field>
                    </div>

                    <Field label="What would you like to discuss?">
                      <div className="relative">
                        <FileText size={14} className="absolute left-3.5 top-3.5 text-gray-400" />
                        <textarea
                          id="booking-what-would-you-like-to-discuss-"
                          rows={3}
                          className={cn(inputCls(), "pl-9 resize-none")}
                          placeholder="Briefly describe your data challenge or agenda..."
                          value={form.challenge}
                          onChange={e => setField("challenge", e.target.value)}
                        />
                      </div>
                    </Field>

                    {apiError && (
                      <div role="alert" className="p-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-700 flex items-start gap-2">
                        <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
                        {apiError}
                      </div>
                    )}

                    <button
                      onClick={handleSubmit}
                      disabled={loading || !form.name || !form.email}
                      className={cn(
                        "w-full py-4 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md",
                        loading || !form.name || !form.email
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-brand-navy text-white hover:bg-brand-charcoal"
                      )}
                    >
                      {loading
                        ? <><Loader2 size={17} className="animate-spin" /> Sending request...</>
                        : "Request Consultation"
                      }
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Confirmation */}
              {step === 4 && (
                <motion.div
                  key="s4"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="py-4 text-center"
                >
                  <div
                    className="bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ width: 72, height: 72 }}
                  >
                    <CheckCircle2 size={38} className="text-emerald-500" />
                  </div>

                  <h3 role="status" className="text-2xl font-display font-bold text-brand-navy mb-2">
                    Request received.
                  </h3>
                  <p className="text-brand-slate text-sm max-w-xs mx-auto mb-8 leading-relaxed">
                    Your preferred time is{" "}
                    <strong className="text-brand-navy">{selTime}</strong> on{" "}
                    <strong className="text-brand-navy">{formattedDate}</strong>.
                    Our team will contact <strong className="text-brand-navy">{form.email}</strong> to confirm availability and meeting details.
                  </p>

                  <div className="bg-gray-50 rounded-lg p-5 mb-6 text-left space-y-3 max-w-sm mx-auto">
                    {[
                      ["Date",     formattedDate],
                      ["Time",     selTime + " (EAT / UTC+3)"],
                      ["Duration", "30 minutes"],
                      ["Format",   "Google Meet / Zoom"],
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between text-sm">
                        <span className="text-brand-slate font-medium">{label}</span>
                        <span className="text-brand-navy font-bold">{value}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={googleCalLink({ date: formattedDate, time: selTime, name: form.name, email: form.email })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-accent-text hover:underline mb-6 block"
                  >
                    <ExternalLink size={14} />
                    Create a tentative calendar note
                  </a>

                  <button
                    onClick={handleClose}
                    className="w-full py-3.5 bg-brand-navy text-white rounded-lg font-bold text-sm hover:bg-brand-charcoal transition-all"
                  >
                    Close
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
