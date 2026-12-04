import React from "react";
import { useParams, Link, useOutletContext } from "react-router-dom";
import { useMeta } from "../lib/useMeta";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, XCircle, ArrowRight, Clock, Calendar } from "lucide-react";
import { PRODUCTS, PRODUCTS_MAP } from "../data/products";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  animate: { transition: { staggerChildren: 0.07 } }
};

export function ProductDetailPage() {
  const { id } = useParams();
  const { openBooking } = useOutletContext();
  const product = PRODUCTS_MAP.get(id);
  useMeta(product?.name, product?.headline);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-navy">Product Not Found</h1>
          <Link
            to="/products"
            className="text-brand-accent-text font-bold hover:underline flex items-center justify-center gap-2"
          >
            <ArrowLeft size={20} /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="page-hero bg-brand-light border-b border-brand-border">
        <div className="section-container">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-brand-slate hover:text-brand-accent-text transition-colors mb-12 font-bold text-sm uppercase tracking-widest"
          >
            <ArrowLeft size={16} /> All Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: headline + CTA */}
            <motion.div
              initial="initial"
              animate="animate"
              variants={stagger}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-lg flex items-center justify-center text-3xl shadow-sm"
                  style={{ background: `color-mix(in srgb, ${product.color} 10%, transparent)` }}
                >
                  {product.icon}
                </div>
                <div>
                  {product.badge && (
                    <span
                      className="block text-[10px] font-bold uppercase tracking-widest mb-1"
                      style={{ color: product.color }}
                    >
                      {product.badge}
                    </span>
                  )}
                  <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                    {product.tagline}
                  </span>
                </div>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-3xl sm:text-4xl md:text-6xl font-display font-bold text-brand-navy leading-tight"
              >
                {product.name}
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-brand-slate leading-relaxed"
              >
                {product.headline}
              </motion.p>

              <motion.p variants={fadeInUp} className="text-brand-slate italic">
                <span className="font-semibold text-brand-navy">Perfect for: </span>
                {product.perfect}
              </motion.p>

              <motion.div variants={fadeInUp} className="flex items-center gap-6 pt-2">
                <div>
                  <div className="text-xl sm:text-2xl lg:text-4xl font-display font-bold text-brand-navy">
                    {product.price}
                  </div>
                  {product.priceNote && (
                    <div className="text-xs text-gray-400 mt-0.5">{product.priceNote}</div>
                  )}
                </div>
                <div className="h-10 w-px bg-gray-200" />
                <div className="flex items-center gap-2 text-brand-slate text-sm font-medium">
                  <Clock size={16} className="text-brand-accent-text" />
                  {product.duration}
                </div>
              </motion.div>

              <motion.button
                variants={fadeInUp}
                onClick={() => openBooking()}
                className="px-10 py-5 text-white rounded-lg font-bold text-lg shadow-sm hover:scale-105 transition-all"
                style={{ background: product.color }}
              >
                {product.cta}
              </motion.button>
            </motion.div>

            {/* Right: Deliverables card */}
            <div className="relative group">
              <div
                className="absolute -inset-4 rounded-lg blur-2xl opacity-40 group-hover:opacity-60 transition-all"
                style={{ background: `color-mix(in srgb, ${product.color} 20%, transparent)` }}
              />
              <div className="relative bg-white border border-gray-100 rounded-lg p-10 shadow-sm space-y-6">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Everything Included
                </h3>
                <ul className="space-y-4">
                  {product.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="mt-0.5 bg-emerald-50 text-emerald-600 rounded-full p-1 shrink-0">
                        <CheckCircle2 size={15} />
                      </div>
                      <span className="text-brand-navy font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process Timeline ──────────────────────────────────────────────── */}
      <section className="section-spacing">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

            {/* Timeline */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-3xl font-display font-bold text-brand-navy mb-2">
                  How It Works
                </h2>
                <p className="text-brand-slate">
                  A proven, structured process — you always know exactly where we are.
                </p>
              </div>

              <div className="relative space-y-0">
                {/* Vertical line */}
                <div
                  className="absolute left-6 top-6 bottom-6 w-px"
                  style={{ background: `color-mix(in srgb, ${product.color} 20%, transparent)` }}
                />
                <div className="space-y-6">
                  {product.process.map(([label, phase, desc], i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.5, delay: i * 0.07 }}
                      className="relative flex gap-8 pl-16"
                    >
                      {/* Step dot */}
                      <div
                        className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm shrink-0"
                        style={{ background: product.color }}
                      >
                        {i + 1}
                      </div>

                      <div className="flex-grow pb-8 border-b border-gray-50 last:border-0">
                        <div className="flex flex-wrap items-baseline gap-3 mb-2">
                          <div
                            className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                            style={{ color: product.color, background: `color-mix(in srgb, ${product.color} 8%, transparent)` }}
                          >
                            {label}
                          </div>
                          <h4 className="text-lg font-bold text-brand-navy">{phase}</h4>
                        </div>
                        <p className="text-brand-slate text-sm leading-relaxed">{desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Not Included */}
              <div className="bg-gray-50 rounded-lg p-8 border border-gray-100 space-y-6">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Not Included
                </h4>
                <ul className="space-y-4">
                  {product.notIncluded.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <XCircle size={15} className="mt-0.5 shrink-0 text-gray-300" />
                      <span className="text-sm text-brand-slate">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-gray-400 pt-2 border-t border-gray-200">
                  Need anything on this list? Ask us about a custom engagement.
                </p>
              </div>

              {/* CTA box */}
              <div
                className="rounded-lg p-8 space-y-6 text-white"
                style={{ background: product.color }}
              >
                <div className="flex items-center gap-3">
                  <Calendar size={20} className="opacity-80" />
                  <h4 className="font-bold text-lg leading-tight">Ready to get started?</h4>
                </div>
                <p className="text-sm opacity-80 leading-relaxed">
                  Book a 30-minute discovery call and we'll confirm scope, timeline, and fit — at no cost.
                </p>
                <button
                  onClick={() => openBooking()}
                  className="w-full py-4 bg-white font-bold text-sm rounded-xl transition-all hover:opacity-90 active:scale-[0.98]"
                  style={{ color: product.color }}
                >
                  Book Discovery Call
                </button>
              </div>

              {/* See all products link */}
              <Link
                to="/products"
                className="flex items-center justify-center gap-2 py-4 border border-gray-200 rounded-lg text-sm font-semibold text-brand-navy hover:border-brand-blue hover:text-brand-accent-text transition-colors"
              >
                <ArrowLeft size={14} /> View All Products
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── Compare / Next product nudge ─────────────────────────────────── */}
      <section className="pb-24">
        <div className="section-container">
          <div className="bg-[#FAFCFE] border border-gray-100 rounded-lg p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2">
              <h3 className="text-xl font-display font-bold text-brand-navy">
                Explore other products
              </h3>
              <p className="text-brand-slate text-sm">
                Each product is designed to solve a specific data challenge. See which one fits next.
              </p>
            </div>
            <Link
              to="/products"
              className="shrink-0 flex items-center gap-2 px-8 py-4 bg-brand-navy text-white rounded-xl font-bold text-sm hover:bg-brand-charcoal transition-colors"
            >
              All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
