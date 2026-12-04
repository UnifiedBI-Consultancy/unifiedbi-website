import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useMeta } from "../lib/useMeta";
import {
  ShieldCheck, Lock, Eye, Server, UserCheck, Mail,
  Cookie, BarChart3, Clock, Globe, AlertCircle, ChevronRight
} from "lucide-react";

const SECTIONS = [
  { id: "overview",    label: "Overview",               icon: <Eye size={18} /> },
  { id: "collection",  label: "Data We Collect",         icon: <BarChart3 size={18} /> },
  { id: "use",         label: "How We Use It",           icon: <Server size={18} /> },
  { id: "security",    label: "Security Standards",      icon: <Lock size={18} /> },
  { id: "processors",  label: "Third-Party Processors",  icon: <Globe size={18} /> },
  { id: "cookies",     label: "Cookies & Analytics",     icon: <Cookie size={18} /> },
  { id: "retention",   label: "Retention Periods",       icon: <Clock size={18} /> },
  { id: "rights",      label: "Your Rights",             icon: <UserCheck size={18} /> },
  { id: "changes",     label: "Policy Changes",          icon: <AlertCircle size={18} /> },
];

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    // IntersectionObserver fires only on threshold crossings — no per-scroll work.
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        });
        // Keep the topmost visible section active (preserves order).
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: "-10% 0px -75% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []); // ids array is module-level constant — stable reference
  return active;
}

function Section({ id, icon, title, number, children }) {
  return (
    <div id={id} className="scroll-mt-32 space-y-6">
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-9 h-9 rounded-xl bg-brand-light text-brand-accent-text flex items-center justify-center mt-0.5">
          {icon}
        </div>
        <div>
          <span className="block text-[10px] font-bold text-brand-accent-text uppercase tracking-[0.25em] mb-1">
            {String(number).padStart(2, "0")}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-brand-navy">{title}</h2>
        </div>
      </div>
      <div className="text-brand-slate leading-relaxed space-y-4 text-sm sm:text-base">
        {children}
      </div>
    </div>
  );
}

function InfoBox({ children }) {
  return (
    <div className="bg-brand-light/60 border border-blue-100 rounded-lg p-6 text-sm text-brand-charcoal leading-relaxed">
      {children}
    </div>
  );
}

function DefinitionList({ items }) {
  return (
    <dl className="space-y-4">
      {items.map(([term, desc], i) => (
        <div key={i} className="grid grid-cols-1 sm:grid-cols-4 gap-1 sm:gap-4">
          <dt className="font-bold text-brand-navy sm:col-span-1 text-sm">{term}</dt>
          <dd className="text-brand-slate sm:col-span-3 text-sm leading-relaxed">{desc}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PrivacyPage() {
  useMeta("Privacy Policy", "How UnifiedBI Consultancy collects and uses information submitted through this website, and how to contact us about privacy.");
  const sectionIds = SECTIONS.map(s => s.id);
  const active = useScrollSpy(sectionIds);

  return (
    <div className="bg-white min-h-screen">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="page-hero bg-brand-light border-b border-brand-border">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2 text-brand-accent-text font-bold text-xs uppercase tracking-[0.25em]">
              <Lock size={14} />
              Privacy Protocol · v2.1
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-display font-bold text-brand-navy leading-tight">
              Privacy Policy
            </h1>
            <p className="text-brand-slate text-lg leading-relaxed max-w-2xl">
              At UnifiedBI Consultancy, data privacy is our foundational principle. We comply with the
              Kenya Data Protection Act 2019 and the EU GDPR to ensure your information remains
              secure, sovereign, and used only as you intend.
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-400 pt-2">
              <Clock size={13} />
              <span>Last updated: <strong className="text-brand-navy">May 19, 2026</strong></span>
              <span className="text-gray-200">·</span>
              <span>Effective: <strong className="text-brand-navy">May 19, 2026</strong></span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Trust Badges ─────────────────────────────────────────────────── */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="section-container">
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {[
              { icon: <ShieldCheck size={16} />, label: "Kenya DPA 2019 Compliant" },
              { icon: <Lock size={16} />,        label: "TLS 1.3 + AES-256" },
              { icon: <UserCheck size={16} />,   label: "GDPR Standards" },
              { icon: <Server size={16} />,      label: "Zero Retention Policy" },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-2 text-[11px] font-bold text-brand-navy uppercase tracking-widest opacity-60">
                <span className="text-brand-accent-text">{b.icon}</span>
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Two-column layout ────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="section-container">
          {/* Mobile TOC — full-width sticky bar above the two-column layout */}
          <div className="lg:hidden overflow-x-auto no-scrollbar border-b border-gray-100 pb-3 mb-8 sticky top-20 bg-white z-20">
            <div className="flex gap-5 whitespace-nowrap py-1">
              {SECTIONS.map(sec => (
                <a key={sec.id} href={`#${sec.id}`}
                  className={`text-[11px] font-bold uppercase tracking-widest transition-colors ${active === sec.id ? "text-brand-accent-text" : "text-gray-400"}`}
                >
                  {sec.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex gap-16 items-start">

            {/* Sticky sidebar TOC — desktop only */}
            <aside className="hidden lg:block w-56 shrink-0 sticky top-32">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.25em] mb-5">Contents</p>
              <nav className="space-y-1">
                {SECTIONS.map(sec => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className={`flex items-center gap-2.5 py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                      active === sec.id
                        ? "bg-brand-light text-brand-accent-text"
                        : "text-brand-slate hover:text-brand-navy hover:bg-gray-50"
                    }`}
                  >
                    <span className={`shrink-0 ${active === sec.id ? "text-brand-accent-text" : "text-gray-300"}`}>
                      {sec.icon}
                    </span>
                    <span className="leading-tight">{sec.label}</span>
                    {active === sec.id && <ChevronRight size={12} className="ml-auto shrink-0" />}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0 max-w-4xl space-y-16">

              {/* 01 Overview */}
              <Section id="overview" icon={<Eye size={18} />} title="Overview" number={1}>
                <p>
                  This Privacy Policy describes how UnifiedBI Consultancy ("we", "us", or "UnifiedBI")
                  collects, processes, stores, and protects personal and operational data submitted through
                  this website and in the course of professional engagements.
                </p>
                <InfoBox>
                  This policy applies to: (i) visitors of unifiedbiconsultancy.com, (ii) individuals who submit
                  enquiry or booking forms, and (iii) personnel of client organisations engaged under a
                  Statement of Work. It does <strong>not</strong> apply to data processed within client-owned
                  cloud environments — those are governed by a separate Data Processing Agreement (DPA).
                </InfoBox>
              </Section>

              {/* 02 Data We Collect */}
              <Section id="collection" icon={<BarChart3 size={18} />} title="Data We Collect" number={2}>
                <p>We collect only what is necessary to deliver and improve our services:</p>
                <DefinitionList items={[
                  ["Identity Data",     "Name, professional title, and organisation provided via contact or booking forms."],
                  ["Contact Data",      "Business email address and, where provided, a direct phone number."],
                  ["Commercial Data",   "Budget range and project scope submitted in enquiry forms."],
                  ["Technical Data",    "Architecture notes, infrastructure details, and dataset samples shared during a project engagement — processed strictly under NDA."],
                  ["Usage Data",        "Pages visited, referral source, browser type, and approximate geolocation via anonymised analytics. No personally identifiable usage data is stored."],
                  ["Communications",    "Emails and notes from sales or delivery discussions, retained in our CRM."],
                ]} />
                <p>We do <strong>not</strong> collect sensitive personal data (health, biometric, or financial
                  account information) through this website.</p>
              </Section>

              {/* 03 How We Use It */}
              <Section id="use" icon={<Server size={18} />} title="How We Use Your Data" number={3}>
                <p>We rely on the following lawful bases under the GDPR and Kenya DPA 2019:</p>
                <div className="space-y-3">
                  {[
                    ["Contract", "To respond to enquiries, schedule discovery calls, and execute Statements of Work."],
                    ["Legitimate Interest", "To improve our website, services, and understand how prospects engage with our content."],
                    ["Consent", "To send marketing emails or case study updates. You may withdraw consent at any time."],
                    ["Legal Obligation", "To retain financial records for the period required by Kenyan tax law."],
                  ].map(([basis, desc], i) => (
                    <div key={i} className="flex gap-3 p-4 bg-gray-50 rounded-xl">
                      <span className="shrink-0 mt-0.5 w-2 h-2 rounded-full bg-brand-blue mt-2"></span>
                      <div>
                        <span className="font-bold text-brand-navy text-sm">{basis}: </span>
                        <span className="text-brand-slate text-sm">{desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>

              {/* 04 Security */}
              <Section id="security" icon={<Lock size={18} />} title="Security Standards" number={4}>
                <p>
                  We implement enterprise-grade Technical and Organisational Measures (TOMs) across all
                  systems handling personal or client data:
                </p>
                <DefinitionList items={[
                  ["Encryption in Transit",  "TLS 1.3 for all data in motion between client browsers, our servers, and cloud environments."],
                  ["Encryption at Rest",     "AES-256 encryption for all stored data including database backups."],
                  ["Access Control",         "Role-based access with the Principle of Least Privilege (PoLP) enforced. MFA required for all engineering environments."],
                  ["Zero Retention",         "Client production datasets are deleted or returned within 14 days of project delivery unless a managed-services retainer is in place."],
                  ["Breach Response",        "A documented incident response plan with notification obligations within 72 hours to affected parties and regulatory authorities as required."],
                  ["Penetration Testing",    "Annual vulnerability assessments of public-facing infrastructure."],
                ]} />
              </Section>

              {/* 05 Third-Party Processors */}
              <Section id="processors" icon={<Globe size={18} />} title="Third-Party Processors" number={5}>
                <p>
                  We do <strong>not</strong> sell, rent, or trade your data. We engage the following categories
                  of trusted sub-processors, each vetted for compliance with global privacy standards:
                </p>
                <DefinitionList items={[
                  ["Cloud Infrastructure",   "Google Cloud Platform, Amazon Web Services, Microsoft Azure — used to host analytics environments. Data residency is configured to comply with client requirements."],
                  ["Email Delivery",         "SMTP provider (self-hosted or a vetted transactional email service) for delivering booking confirmations and enquiry responses."],
                  ["CRM",                    "Secure client relationship management tooling for tracking active engagements. Access is restricted to UnifiedBI staff only."],
                  ["Website Analytics",      "Privacy-first analytics (no fingerprinting, no cross-site tracking). No data is shared with advertising networks."],
                ]} />
                <p>
                  A full list of sub-processors is available upon request. Enterprise clients may negotiate
                  sub-processor approval rights in their DPA.
                </p>
              </Section>

              {/* 06 Cookies */}
              <Section id="cookies" icon={<Cookie size={18} />} title="Cookies & Analytics" number={6}>
                <p>
                  This website uses a minimal set of cookies. We do <strong>not</strong> use advertising
                  cookies, cross-site trackers, or third-party analytics services that monetise your data.
                </p>
                <DefinitionList items={[
                  ["Strictly Necessary",  "Session cookies required for the website to function (e.g., admin session authentication). Cannot be disabled."],
                  ["Functional",          "Remembers UI preferences (e.g., admin status filters). Stored in localStorage, never transmitted to third parties."],
                  ["Analytics",           "Anonymised, aggregated page-view data used to improve site performance. No personal identifiers are stored."],
                ]} />
                <p>
                  You may clear cookies at any time via your browser settings. Disabling functional cookies
                  will not affect access to any content.
                </p>
              </Section>

              {/* 07 Retention */}
              <Section id="retention" icon={<Clock size={18} />} title="Retention Periods" number={7}>
                <p>
                  We retain data for the shortest period necessary for the stated purpose, or as required by law:
                </p>
                <DefinitionList items={[
                  ["Enquiry & Booking Forms",    "12 months from submission, or until a commercial relationship begins (whichever is longer)."],
                  ["Active Engagement Data",     "Duration of the project plus 12 months post-delivery for warranty and follow-on support purposes."],
                  ["Financial Records",           "7 years as required by Kenyan tax legislation."],
                  ["Email Communications",        "3 years from last interaction."],
                  ["Website Analytics",           "Rolling 12-month window; data older than 12 months is automatically deleted."],
                  ["Client Dataset Backups",      "Deleted within 14 days of project delivery unless a retainer agreement stipulates otherwise."],
                ]} />
              </Section>

              {/* 08 Rights */}
              <Section id="rights" icon={<UserCheck size={18} />} title="Your Rights" number={8}>
                <p>
                  Under the Kenya Data Protection Act 2019 and the EU GDPR, you have the following rights
                  with respect to your personal data:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    ["Access",          "Request a copy of all personal data we hold about you."],
                    ["Rectification",   "Correct inaccurate or incomplete data."],
                    ["Erasure",         "Request deletion (“right to be forgotten”) where no legal basis remains."],
                    ["Portability",     "Receive your data in a structured, machine-readable format."],
                    ["Objection",       "Object to processing based on legitimate interests."],
                    ["Withdraw Consent","Opt out of marketing communications at any time without penalty."],
                  ].map(([right, desc], i) => (
                    <div key={i} className="p-4 bg-gray-50 rounded-xl space-y-1">
                      <span className="block font-bold text-brand-navy text-sm">{right}</span>
                      <span className="block text-xs text-brand-slate leading-relaxed">{desc}</span>
                    </div>
                  ))}
                </div>
                <p>
                  To exercise any of these rights, email our Data Protection Officer at{" "}
                  <a href="mailto:info@unifiedbiconsultancy.com" className="text-brand-accent-text font-semibold hover:underline">
                    info@unifiedbiconsultancy.com
                  </a>. We will respond within 30 days.
                </p>
              </Section>

              {/* 09 Policy Changes */}
              <Section id="changes" icon={<AlertCircle size={18} />} title="Policy Changes" number={9}>
                <p>
                  We may update this policy to reflect changes in our practices, technology, legal requirements,
                  or other factors. Material changes will be communicated via email to active clients and
                  announced on this page with an updated effective date.
                </p>
                <p>
                  Continued use of our services after the effective date constitutes acceptance of the
                  updated policy. If you object to any change, you may terminate your engagement in
                  accordance with the MSA.
                </p>
              </Section>

              {/* DPO contact block */}
              <div className="pt-12 border-t border-gray-100">
                <div className="bg-brand-navy rounded-lg p-8 md:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <div className="relative z-10 space-y-3 max-w-sm">
                    <div className="flex items-center gap-2 text-brand-accent-text font-bold text-xs uppercase tracking-widest">
                      <ShieldCheck size={14} />
                      Data Protection Officer
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold">Privacy Enquiries</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      For data access requests, breach reports, DPA negotiations, or any other privacy
                      matter, contact our DPO directly.
                    </p>
                  </div>
                  <a
                    href="mailto:info@unifiedbiconsultancy.com"
                    className="relative z-10 w-full md:w-auto shrink-0 flex items-center gap-3 px-6 py-4 bg-brand-blue hover:bg-brand-light0 text-white rounded-lg font-bold text-sm transition-all shadow-sm"
                  >
                    <Mail size={18} className="shrink-0" />
                    <span className="break-all">info@unifiedbiconsultancy.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
