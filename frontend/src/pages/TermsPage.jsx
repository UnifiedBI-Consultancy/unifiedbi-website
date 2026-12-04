import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useMeta } from "../lib/useMeta";
import {
  Scale, FileText, Globe, Gavel, ShieldCheck,
  DollarSign, Cpu, Lock, XCircle, AlertCircle,
  ChevronRight, Mail, Clock
} from "lucide-react";

const SECTIONS = [
  { id: "s1",  label: "Agreement Scope",          icon: <FileText size={18} /> },
  { id: "s2",  label: "Performance of Services",  icon: <Cpu size={18} /> },
  { id: "s3",  label: "Fees & Payment",            icon: <DollarSign size={18} /> },
  { id: "s4",  label: "Intellectual Property",     icon: <ShieldCheck size={18} /> },
  { id: "s5",  label: "Confidentiality",           icon: <Lock size={18} /> },
  { id: "s6",  label: "Data Protection",           icon: <Globe size={18} /> },
  { id: "s7",  label: "Warranties",                icon: <Scale size={18} /> },
  { id: "s8",  label: "Limitation of Liability",   icon: <AlertCircle size={18} /> },
  { id: "s9",  label: "Termination",               icon: <XCircle size={18} /> },
  { id: "s10", label: "Governing Law",             icon: <Gavel size={18} /> },
];

const HIGHLIGHTS = [
  { label: "Payment split",    value: "50 / 50",       note: "Deposit on signing · balance on delivery" },
  { label: "Net payment term", value: "14 days",       note: "Late payments accrue 1.5% / month" },
  { label: "IP transfer",      value: "Full ownership", note: "On final payment, deliverables are yours" },
  { label: "NDA duration",     value: "3 years",       note: "Post-termination confidentiality period" },
  { label: "Liability cap",    value: "2× SOW fees",   note: "No liability for indirect / consequential loss" },
  { label: "Jurisdiction",     value: "Kenya (NCIA)",  note: "Arbitration in Nairobi under NCIA rules" },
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

function Section({ id, icon, number, title, children }) {
  return (
    <div id={id} className="scroll-mt-32 space-y-6">
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-9 h-9 rounded-xl bg-brand-light text-brand-accent-text flex items-center justify-center mt-0.5">
          {icon}
        </div>
        <div>
          <span className="block text-[10px] font-bold text-brand-accent-text uppercase tracking-[0.25em] mb-1">
            Section {String(number).padStart(2, "0")}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-brand-navy">{title}</h2>
        </div>
      </div>
      <div className="space-y-5 text-brand-slate leading-relaxed text-sm sm:text-base pl-0">
        {children}
      </div>
    </div>
  );
}

function Clause({ n, children }) {
  return (
    <div className="flex gap-4">
      <span className="shrink-0 text-[10px] font-bold text-gray-300 pt-1 w-8">{n}</span>
      <p>{children}</p>
    </div>
  );
}

function InfoBox({ children }) {
  return (
    <div className="bg-amber-50 border border-amber-100 rounded-lg p-5 text-sm text-brand-charcoal leading-relaxed flex gap-3">
      <AlertCircle size={16} className="shrink-0 text-amber-500 mt-0.5" />
      <div>{children}</div>
    </div>
  );
}

export function TermsPage() {
  useMeta("Terms of Service", "Read the terms for engaging UnifiedBI Consultancy and contact us about the scope of a proposed engagement.");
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
              <Scale size={14} />
              Master Services Agreement · v2.1
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-display font-bold text-brand-navy leading-tight">
              Terms of Service
            </h1>
            <p className="text-brand-slate text-lg leading-relaxed max-w-2xl">
              This document establishes the Master Services Agreement (MSA) governing all professional
              engagements between you and UnifiedBI Consultancy By commissioning any service,
              you agree to these terms.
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

      {/* ── Plain-language summary ────────────────────────────────────────── */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="section-container">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <FileText size={13} />
              Key Terms at a Glance — plain language summary
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {HIGHLIGHTS.map((h, i) => (
                <div key={i} className="bg-[#FAFCFE] border border-gray-100 rounded-lg p-4 space-y-1">
                  <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">{h.label}</span>
                  <span className="block text-base font-bold text-brand-navy leading-tight">{h.value}</span>
                  <span className="block text-[11px] text-brand-slate leading-snug">{h.note}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 italic">
              This summary is for convenience only. The full legal text below governs in the event of any discrepancy.
            </p>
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
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.25em] mb-5">Sections</p>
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

            {/* Legal text */}
            <div className="flex-1 min-w-0 max-w-4xl space-y-16">

              {/* 1 – Scope */}
              <Section id="s1" icon={<FileText size={18} />} number={1} title="Scope of Agreement">
                <Clause n="1.1">
                  This Master Services Agreement ("Agreement") sets out the general terms and conditions
                  under which UnifiedBI Consultancy ("Service Provider", "we", or "UnifiedBI") delivers
                  data engineering, business intelligence, machine learning, and strategic data consulting
                  services to its clients ("Client" or "you").
                </Clause>
                <Clause n="1.2">
                  Specific deliverables, timelines, team composition, and fees for individual projects are
                  defined in separate Statements of Work ("SOW"). Each SOW is incorporated into and
                  governed by this MSA. In the event of a conflict, the SOW prevails for project-specific
                  matters and the MSA prevails for all general commercial terms.
                </Clause>
                <Clause n="1.3">
                  This Agreement supersedes all prior proposals, representations, and understandings,
                  whether written or oral, relating to its subject matter.
                </Clause>
              </Section>

              {/* 2 – Performance */}
              <Section id="s2" icon={<Cpu size={18} />} number={2} title="Performance of Services">
                <Clause n="2.1">
                  UnifiedBI shall perform all services described in each SOW in a professional and workmanlike
                  manner, consistent with generally accepted industry standards including ISO/IEC 27001
                  for information security management.
                </Clause>
                <Clause n="2.2">
                  The Client shall provide timely access to the necessary data, systems, documentation,
                  and personnel required for service delivery. Delays or failures in providing such access
                  may extend agreed delivery timelines without penalty to UnifiedBI.
                </Clause>
                <Clause n="2.3">
                  UnifiedBI may engage qualified sub-contractors to perform elements of the services, provided
                  that UnifiedBI remains responsible for all work delivered under the SOW and such
                  sub-contractors are bound by equivalent confidentiality and data protection obligations.
                </Clause>
                <Clause n="2.4">
                  A delivery acceptance period of five (5) business days applies to all final deliverables.
                  Deliverables not formally rejected within this period are deemed accepted.
                </Clause>
              </Section>

              {/* 3 – Fees */}
              <Section id="s3" icon={<DollarSign size={18} />} number={3} title="Fees and Payment Terms">
                <Clause n="3.1">
                  All fees are stated in the applicable SOW and may be structured as fixed-price,
                  time-and-materials, or monthly retainer, as agreed in writing.
                </Clause>
                <Clause n="3.2">
                  <strong>Default Payment Schedule:</strong> 50% deposit is due upon SOW execution before
                  work commences; the remaining 50% is due upon delivery and acceptance of final
                  deliverables.
                </Clause>
                <Clause n="3.3">
                  <strong>Net 14:</strong> All invoices are payable within fourteen (14) calendar days of
                  issue. Late payments accrue interest at 1.5% per month (18% per annum) on the
                  outstanding balance.
                </Clause>
                <Clause n="3.4">
                  All fees are exclusive of applicable taxes, duties, or levies (including VAT/GST where
                  applicable), which shall be borne by the Client.
                </Clause>
                <Clause n="3.5">
                  UnifiedBI reserves the right to suspend services on accounts with outstanding invoices
                  exceeding thirty (30) calendar days past due, without prejudice to any other remedy.
                </Clause>
                <InfoBox>
                  Productized engagements (e.g., DataAudit360, DataPulse) require 100% payment upfront
                  due to their fixed-scope, accelerated delivery model.
                </InfoBox>
              </Section>

              {/* 4 – IP */}
              <Section id="s4" icon={<ShieldCheck size={18} />} number={4} title="Intellectual Property">
                <Clause n="4.1">
                  <strong>Work Product:</strong> Upon receipt of full payment for all fees under a SOW,
                  UnifiedBI assigns to the Client all right, title, and interest in the custom deliverables
                  created specifically for the Client under that SOW, including source code, models,
                  reports, and documentation.
                </Clause>
                <Clause n="4.2">
                  <strong>Pre-Existing and General IP:</strong> UnifiedBI retains full ownership of all
                  pre-existing tools, reusable frameworks, proprietary methodologies, and general
                  know-how. To the extent such IP is incorporated into the Work Product, UnifiedBI grants the
                  Client a non-exclusive, perpetual, royalty-free, sub-licensable licence to use it as
                  part of the delivered system.
                </Clause>
                <Clause n="4.3">
                  UnifiedBI may reference the engagement in anonymised case studies or portfolio materials
                  unless the Client has designated the engagement as confidential in the SOW.
                </Clause>
              </Section>

              {/* 5 – Confidentiality */}
              <Section id="s5" icon={<Lock size={18} />} number={5} title="Confidentiality">
                <Clause n="5.1">
                  Each party agrees to maintain the strict confidentiality of all trade secrets, business
                  strategies, financial data, technical specifications, and personal data disclosed by the
                  other party during the course of the engagement ("Confidential Information").
                </Clause>
                <Clause n="5.2">
                  Confidential Information shall not be disclosed to any third party without prior written
                  consent, except to employees or sub-contractors who have a strict need to know and are
                  bound by equivalent obligations.
                </Clause>
                <Clause n="5.3">
                  Confidentiality obligations under this section survive the termination or expiry of this
                  Agreement for a period of <strong>three (3) years</strong>.
                </Clause>
                <Clause n="5.4">
                  These obligations do not apply to information that: (a) is or becomes publicly available
                  through no fault of the receiving party; (b) was already known prior to disclosure;
                  (c) is independently developed; or (d) must be disclosed by law or court order.
                </Clause>
              </Section>

              {/* 6 – Data Protection */}
              <Section id="s6" icon={<Globe size={18} />} number={6} title="Data Protection">
                <Clause n="6.1">
                  UnifiedBI complies with the Kenya Data Protection Act 2019 ("DPA") and, where applicable,
                  the EU General Data Protection Regulation ("GDPR"). All personal data is processed
                  solely on the Client's documented instructions.
                </Clause>
                <Clause n="6.2">
                  Where UnifiedBI processes personal data as a data processor on behalf of the Client as
                  controller, the parties shall execute a separate Data Processing Agreement ("DPA")
                  prior to processing commencing. Our standard DPA is available on request.
                </Clause>
                <Clause n="6.3">
                  UnifiedBI implements rigorous technical and organisational security measures including
                  end-to-end encryption (TLS 1.3 / AES-256), least-privilege access controls, and
                  zero-retention policies for client production data after project delivery.
                </Clause>
                <Clause n="6.4">
                  In the event of a personal data breach affecting Client data, UnifiedBI will notify the
                  Client within seventy-two (72) hours of becoming aware, and will provide reasonable
                  cooperation in any regulatory notification process.
                </Clause>
              </Section>

              {/* 7 – Warranties */}
              <Section id="s7" icon={<Scale size={18} />} number={7} title="Warranties and Representations">
                <Clause n="7.1">
                  UnifiedBI warrants that: (a) it has the right and authority to enter into this Agreement;
                  (b) services will be performed with reasonable skill and care; and (c) deliverables will
                  materially conform to the specifications in the SOW for thirty (30) days post-delivery
                  (the "Warranty Period").
                </Clause>
                <Clause n="7.2">
                  The Client warrants that: (a) it has the right to provide UnifiedBI with the data and system
                  access necessary to perform the services; and (b) the use of Client data by UnifiedBI as
                  instructed will not infringe any third-party rights.
                </Clause>
                <Clause n="7.3">
                  Except as expressly stated in this Agreement, all warranties, conditions, and
                  representations (whether express, implied, statutory, or otherwise) are excluded to the
                  fullest extent permitted by law.
                </Clause>
              </Section>

              {/* 8 – Liability */}
              <Section id="s8" icon={<AlertCircle size={18} />} number={8} title="Limitation of Liability">
                <Clause n="8.1">
                  UnifiedBI's total aggregate liability to the Client arising out of or in connection with any
                  single SOW — whether in contract, tort (including negligence), or otherwise — shall not
                  exceed <strong>two times (2×) the total fees paid</strong> under that SOW in the
                  twelve months preceding the claim.
                </Clause>
                <Clause n="8.2">
                  In no event shall either party be liable for indirect, incidental, special, or
                  consequential damages, including but not limited to loss of revenue, lost profits, loss
                  of data, or business interruption, even if advised of the possibility of such damages.
                </Clause>
                <Clause n="8.3">
                  Nothing in this Agreement limits either party's liability for: (a) death or personal
                  injury caused by negligence; (b) fraud or fraudulent misrepresentation; or (c) any
                  other liability that cannot be excluded or limited by applicable law.
                </Clause>
              </Section>

              {/* 9 – Termination */}
              <Section id="s9" icon={<XCircle size={18} />} number={9} title="Termination">
                <Clause n="9.1">
                  Either party may terminate this Agreement or any SOW for convenience by providing
                  thirty (30) days' written notice, subject to payment of all fees for work completed up
                  to the termination date.
                </Clause>
                <Clause n="9.2">
                  Either party may terminate immediately upon written notice if the other party: (a)
                  commits a material breach that is not remedied within fifteen (15) business days of
                  notice; (b) becomes insolvent or enters administration; or (c) engages in fraudulent or
                  illegal conduct.
                </Clause>
                <Clause n="9.3">
                  Upon termination, UnifiedBI will deliver all completed work product and return or securely
                  destroy all Client Confidential Information and data within fourteen (14) days.
                </Clause>
                <Clause n="9.4">
                  Sections 3 (outstanding payment obligations), 4 (IP), 5 (Confidentiality), 6 (Data
                  Protection), 8 (Liability), and 10 (Governing Law) survive termination.
                </Clause>
              </Section>

              {/* 10 – Governing Law */}
              <Section id="s10" icon={<Gavel size={18} />} number={10} title="Governing Law & Jurisdiction">
                <Clause n="10.1">
                  This Agreement and all SOWs are governed by and construed in accordance with the
                  laws of the <strong>Republic of Kenya</strong>, without regard to its conflict of law
                  provisions.
                </Clause>
                <Clause n="10.2">
                  Any dispute, controversy, or claim arising out of or relating to this Agreement shall
                  first be referred to senior representatives of both parties for good-faith negotiation for
                  a period of thirty (30) days.
                </Clause>
                <Clause n="10.3">
                  If a dispute cannot be resolved through negotiation, it shall be finally settled by
                  binding arbitration in Nairobi, Kenya, under the rules of the{" "}
                  <strong>Nairobi Centre for International Arbitration (NCIA)</strong>. The language of
                  arbitration shall be English. The award shall be final and binding on both parties.
                </Clause>
                <Clause n="10.4">
                  Nothing in this clause prevents either party from seeking urgent injunctive or other
                  equitable relief from a court of competent jurisdiction.
                </Clause>
              </Section>

              {/* Custom MSA + Contact */}
              <div className="pt-12 border-t border-gray-100 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#FAFCFE] border border-gray-100 rounded-lg p-7 space-y-3">
                    <div className="w-10 h-10 bg-brand-light rounded-xl flex items-center justify-center text-brand-accent-text">
                      <FileText size={20} />
                    </div>
                    <h4 className="font-bold text-brand-navy">Custom MSA</h4>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      Enterprise clients with specific compliance, procurement, or legal requirements may
                      request a customised Master Services Agreement during the discovery phase.
                    </p>
                    <a href="mailto:info@unifiedbiconsultancy.com" className="inline-flex items-center gap-2 text-sm font-bold text-brand-accent-text hover:underline">
                      <Mail size={14} />
                      Contact Legal Team
                    </a>
                  </div>

                  <div className="bg-brand-navy rounded-lg p-7 text-white space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-coral/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10 w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-brand-accent-text">
                      <Scale size={20} />
                    </div>
                    <h4 className="relative z-10 font-bold">General Enquiries</h4>
                    <p className="relative z-10 text-sm text-gray-400 leading-relaxed">
                      Questions about these terms or how they apply to your engagement?
                    </p>
                    <a href="mailto:info@unifiedbiconsultancy.com" className="relative z-10 inline-flex items-center gap-2 text-sm font-bold text-brand-accent-text hover:text-brand-coral transition-colors">
                      info@unifiedbiconsultancy.com
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
