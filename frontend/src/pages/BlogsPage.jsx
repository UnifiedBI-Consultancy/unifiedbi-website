import React from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { useMeta } from "../lib/useMeta";
import { BLOGS } from "../data/blogs";
import { ScrollNudge } from "../components/ScrollNudge";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1 } },
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BlogsPage() {
  useMeta(
    "Blog",
    "Practical data strategy insights for founders and business leaders in East Africa. Straight-talking guides on BI, analytics, data engineering, and more."
  );
  const navigate = useNavigate();
  const { openBooking } = useOutletContext();

  return (
    <div className="bg-white">
      <ScrollNudge onBook={openBooking} label="Want to discuss your data strategy?" />

      {/* Hero */}
      <section className="page-hero bg-brand-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#2457A6_0%,transparent_50%)] opacity-30 pointer-events-none" />
        <div className="section-container relative text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="max-w-3xl mx-auto space-y-10"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full"
            >
              <span className="text-[10px] font-bold tracking-[0.3em] text-brand-accent-text uppercase">
                Insights
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-[56px] lg:leading-[60px] font-display font-bold leading-[1.05] tracking-tight"
            >
              Data Insights for{" "}
              <span className="text-brand-accent-text">Founders</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400 leading-relaxed font-light"
            >
              Practical guides on data strategy, analytics, and decision-making
              for growing businesses in East Africa and beyond.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="bg-white border-b border-gray-100 py-16 -mt-10 relative z-10">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: "Articles Published", val: String(BLOGS.length) },
              { label: "Topics Covered", val: "6" },
              { label: "Avg. Reading Time", val: "8 min" },
              { label: "New Posts", val: "Monthly" },
            ].map((stat, i) => (
              <div key={i} className="text-center md:border-r border-gray-100 last:border-0 px-4">
                <div className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-1">{stat.val}</div>
                <div className="text-[10px] font-bold text-brand-slate uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blog grid */}
      <section className="section-spacing bg-gray-50">
        <div className="section-container">
          {BLOGS.length === 0 ? (
            <p className="text-center text-brand-slate text-lg py-20">
              No posts yet — check back soon.
            </p>
          ) : (
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 gap-10"
            >
              {BLOGS.map((post) => (
                <motion.article
                  key={post.id}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                  onClick={() => navigate("/blog/" + post.id)}
                  className="bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm hover:shadow-sm transition-all duration-200 flex flex-col group cursor-pointer"
                >
                  <div className="h-1.5 bg-gradient-to-r from-brand-blue to-blue-400" />
                  <div className="p-8 md:p-10 flex flex-col flex-grow space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent-text bg-brand-light px-3 py-1 rounded-full">
                        <Tag size={10} />
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-brand-slate font-medium uppercase tracking-widest">
                        <Clock size={11} />
                        {post.readingTime}
                      </span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-brand-navy leading-snug group-hover:text-brand-accent-text transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-base text-brand-slate leading-relaxed flex-grow line-clamp-4">
                      {post.excerpt}
                    </p>
                    <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-[11px] text-gray-400">
                        {formatDate(post.publishedDate)}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-brand-navy group-hover:bg-brand-navy group-hover:text-white group-hover:border-brand-navy transition-all shadow-sm">
                        <ArrowRight size={18} />
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 -skew-x-12 transform translate-x-1/2 pointer-events-none" />
        <div className="section-container relative">
          <div className="max-w-3xl space-y-8">
            <h2 className="text-sm font-bold text-brand-accent-text uppercase tracking-[0.3em]">
              Ready to put insights into action?
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold leading-tight">
              Let's talk about your{" "}
              <span className="text-brand-accent-text">data strategy.</span>
            </h3>
            <p className="text-xl text-gray-400">
              Book a free discovery call. We will review your current reporting setup and tell you exactly where to start.
            </p>
            <div className="pt-6">
              <button
                onClick={() => openBooking("Data Strategy Consultation")}
                className="px-10 py-5 bg-brand-blue hover:bg-brand-charcoal text-white rounded-lg font-bold text-lg transition-all shadow-sm shadow-blue-900/20"
              >
                Book a Discovery Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
