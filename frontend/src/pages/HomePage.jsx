import { Link, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Database, BarChart3, TrendingUp, Workflow, ShieldCheck, Check, ArrowUpRight } from "lucide-react";
import { InteractiveDashboard } from "../components/InteractiveDashboard";
import { useMeta } from "../lib/useMeta";
import { PRODUCTS } from "../data/products";

const PRACTICES = [
  { title: "Data engineering", outcome: "Build trusted foundations.", description: "Connect operational systems with reliable pipelines, integration and well-designed data platforms.", icon: Database, href: "/services/engineering" },
  { title: "Business intelligence", outcome: "Understand performance.", description: "Bring reporting together with clear KPIs, semantic models and dashboards your teams can use.", icon: BarChart3, href: "/services/bi" },
  { title: "Data science & AI", outcome: "Predict and optimize.", description: "Turn business questions into practical forecasting, risk and decision-support models.", icon: TrendingUp, href: "/services/ml" },
  { title: "Digital transformation", outcome: "Make operations work better.", description: "Replace disconnected manual work with accountable workflows, applications and automation.", icon: Workflow, href: "/services/transformation" },
  { title: "Governance & advisory", outcome: "Trust the information you use.", description: "Establish data quality, access standards and a roadmap grounded in business priorities.", icon: ShieldCheck, href: "/services/governance" },
];

const INDUSTRIES = [
  { title: "Financial services", challenge: "Bring portfolio, risk and operational reporting into one consistent view." },
  { title: "Manufacturing", challenge: "Connect production, inventory and cost data to understand performance." },
  { title: "Agribusiness", challenge: "Make supply, field and distribution information easier to act on." },
  { title: "Retail & commerce", challenge: "Unify sales, stock and customer data across channels and locations." },
  { title: "Public institutions", challenge: "Build transparent reporting and accountable digital workflows." },
];

const APPROACH = [
  { title: "Understand", description: "Start with your business question, people and current data. Agree on what success means." },
  { title: "Connect", description: "Build dependable foundations and make quality, ownership and access explicit." },
  { title: "Explain", description: "Translate the data into useful reporting, tested models and clear next actions." },
  { title: "Enable", description: "Document the solution, support adoption and give your team the confidence to own it." },
];

export function HomePage() {
  const { openBooking } = useOutletContext();
  useMeta("From data to direction.", "UnifiedBI Consultancy brings data engineering, business intelligence, data science and digital transformation together. Nairobi, Kenya.");

  return (
    <div>
      <section className="section-spacing bg-brand-light border-b border-brand-border">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-20 items-center">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="space-y-6 max-w-xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-brand-slate uppercase flex items-center gap-3">
                <span className="w-6 h-0.5 bg-brand-coral shrink-0" /> Data. Intelligence. Direction.
              </p>
              <h1 className="text-[clamp(2.5rem,4.2vw,4.5rem)] leading-[1.05] font-semibold text-brand-navy">
                From data<br />to direction<span className="text-brand-coral">.</span>
              </h1>
              <p className="text-lg xl:text-xl text-brand-slate leading-relaxed max-w-lg">
                Bring your data together, understand your business, and act with confidence.
                We build dependable foundations and practical systems that turn complexity into clarity.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <button onClick={() => openBooking()} className="btn-primary gap-3">Book consultation <ArrowRight size={18} /></button>
                <Link to="/services" className="btn-secondary">Explore our services</Link>
              </div>
              <p className="text-sm text-brand-slate">Nairobi, Kenya. Built around your business.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="min-w-0 w-full max-w-2xl lg:justify-self-end">
              <InteractiveDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="section-container">
          <div className="section-heading">
            <p className="text-xs uppercase tracking-widest font-semibold text-brand-accent-text mb-3">What we do</p>
            <h2 className="text-3xl sm:text-4xl text-brand-navy mb-4">One connected approach to your data.</h2>
            <p className="text-brand-slate">From the systems that collect information to the decisions it supports, we help you connect the pieces.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRACTICES.map(({ title, outcome, description, icon: Icon, href }) => (
              <Link key={title} to={href} className="group border border-brand-border rounded-lg p-6 lg:p-8 flex flex-col items-start hover:border-brand-navy transition-colors duration-200">
                <Icon size={24} className="text-brand-navy mb-6" />
                <h3 className="text-lg text-brand-navy mb-2">{title}</h3>
                <p className="font-medium text-sm mb-3">{outcome}</p>
                <p className="text-sm text-brand-slate leading-relaxed mb-6 max-w-prose">{description}</p>
                <span className="inline-flex items-center gap-2 text-sm text-brand-accent-text font-medium mt-auto">Explore service <ArrowUpRight size={16} /></span>
              </Link>
            ))}
            <div className="bg-brand-navy text-white rounded-lg p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">Not sure where to start?</p>
                <h3 className="text-xl mb-3">Start with the question, not the technology.</h3>
                <p className="text-sm text-gray-400 leading-relaxed">Tell us what is difficult today. We will help identify the right starting point and scope.</p>
              </div>
              <button onClick={() => openBooking("Data challenge consultation")} className="text-sm text-left font-medium flex items-center gap-3">Talk to our team <ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="section-spacing bg-brand-canvas border-y border-brand-border">
        <div className="section-container grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-widest font-semibold text-brand-accent-text mb-3">Industry challenges</p>
            <h2 className="text-3xl sm:text-4xl text-brand-navy mb-4">Different sectors. A shared need for clarity.</h2>
            <p className="text-brand-slate">Examples of the questions our services can help address, not a list of claimed clients.</p>
          </div>
          <div className="lg:col-span-8 border-t border-brand-border divide-y divide-brand-border">
            {INDUSTRIES.map((industry) => (
              <div key={industry.title} className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 sm:gap-6 py-5">
                <h3 className="text-base text-brand-navy">{industry.title}</h3>
                <p className="text-sm text-brand-slate leading-relaxed max-w-prose">{industry.challenge}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-widest font-semibold text-brand-accent-text mb-3">In practice</p>
              <h2 className="text-3xl sm:text-4xl text-brand-navy mb-4">See how the pieces connect.</h2>
              <p className="text-brand-slate">Illustrative scenarios show potential approaches to reporting, engineering and analytics. They are not verified client results.</p>
            </div>
            <Link to="/case-studies" className="inline-flex gap-2 items-center text-sm font-medium text-brand-accent-text">Explore scenarios <ArrowRight size={18} /></Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "A clearer view of credit risk", label: "Financial services", description: "Connect fragmented lending information with consistent reporting and a practical risk-monitoring approach.", href: "/case-studies/credit-risk" },
              { title: "Connecting operational data", label: "Logistics", description: "Explore how data pipelines and shared metrics can bring fleet and operational systems into one view.", href: "/case-studies/logistics" },
            ].map((scenario) => (
              <Link key={scenario.href} to={scenario.href} className="rounded-lg border border-brand-border p-6 sm:p-8 hover:border-brand-navy transition-colors duration-200">
                <p className="text-xs text-brand-slate uppercase tracking-widest mb-4">{scenario.label} / Illustrative</p>
                <h3 className="text-xl text-brand-navy mb-3">{scenario.title}</h3>
                <p className="text-brand-slate text-sm leading-relaxed mb-6 max-w-prose">{scenario.description}</p>
                <span className="inline-flex items-center gap-2 text-brand-accent-text text-sm font-medium">View scenario <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-brand-navy text-white">
        <div className="section-container">
          <p className="text-xs uppercase tracking-widest font-semibold text-brand-accent-text mb-3">How we work</p>
          <h2 className="text-3xl sm:text-4xl max-w-xl mb-12">Useful outcomes. Clear ownership. No unnecessary complexity.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {APPROACH.map((phase, index) => (
              <div key={phase.title} className="border-t border-white/25 pt-5">
                <p className="text-brand-accent-text text-sm mb-6">0{index + 1}</p>
                <h3 className="text-lg mb-3">{phase.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-brand-light">
        <div className="section-container">
          <div className="section-heading">
            <p className="text-xs uppercase tracking-widest font-semibold text-brand-accent-text mb-3">Structured engagements</p>
            <h2 className="text-3xl sm:text-4xl text-brand-navy mb-4">A focused way to get started.</h2>
            <p className="text-brand-slate">Explore our existing packages. We confirm scope, timelines and pricing together before work begins.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PRODUCTS.filter((product) => ["audit360", "pulse", "flow"].includes(product.id)).map((product) => (
              <div key={product.id} className="border border-brand-border bg-white rounded-lg p-6 lg:p-8 flex flex-col">
                <h3 className="text-xl text-brand-navy mb-3">{product.name}</h3>
                <p className="text-sm text-brand-slate mb-6">{product.headline}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {product.deliverables.slice(0, 3).map((item) => <li key={item} className="flex gap-2 text-sm text-brand-slate"><Check size={16} className="shrink-0 mt-0.5 text-brand-navy" />{item}</li>)}
                </ul>
                <Link to={`/products/${product.id}`} className="text-sm text-brand-accent-text font-medium flex gap-2 items-center">View package <ArrowRight size={16} /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="section-container grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold text-brand-accent-text mb-3">Insights</p>
            <h2 className="text-3xl text-brand-navy mb-4 max-w-lg">Practical thinking for better data decisions.</h2>
            <p className="text-brand-slate mb-6 max-w-prose">Read our perspectives on data foundations, reporting and turning information into useful action.</p>
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-brand-accent-text font-medium">Read our insights <ArrowRight size={18} /></Link>
          </div>
          <div className="md:border-l md:border-brand-border md:pl-12">
            <p className="text-xs uppercase tracking-widest font-semibold text-brand-accent-text mb-3">Let’s talk</p>
            <h2 className="text-3xl text-brand-navy mb-4 max-w-lg">What would clarity change for your business?</h2>
            <p className="text-brand-slate mb-6 max-w-prose">Bring a question, a challenge or an idea. We will work out the next step together.</p>
            <button onClick={() => openBooking()} className="btn-primary gap-3">Book consultation <ArrowRight size={18} /></button>
          </div>
        </div>
      </section>
    </div>
  );
}
