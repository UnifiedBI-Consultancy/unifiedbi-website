import React from "react";
import { useParams, useNavigate, Link, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag, ArrowRight } from "lucide-react";
import { useMeta } from "../lib/useMeta";
import { BLOGS } from "../data/blogs";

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

function Intro({ text }) {
  return (
    <p className="text-xl text-brand-slate leading-relaxed font-light border-l-2 border-brand-blue pl-5 italic">
      {text}
    </p>
  );
}

function Paragraph({ text }) {
  return (
    <p className="text-lg text-brand-charcoal leading-[1.85]">{text}</p>
  );
}

function H2({ text }) {
  return (
    <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-navy pt-12 pb-1 leading-snug border-t border-gray-100 mt-4">
      {text}
    </h2>
  );
}

function H3({ text }) {
  return (
    <h3 className="text-xl font-display font-bold text-brand-navy pt-8 pb-1 leading-snug">
      {text}
    </h3>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-3 pl-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-lg text-brand-charcoal leading-[1.75]">
          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-brand-blue flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Callout({ label, rows }) {
  return (
    <div className="rounded-lg border border-blue-100 bg-brand-light/60 overflow-hidden">
      <div className="px-6 py-3 bg-brand-blue/90 text-white text-xs font-bold uppercase tracking-widest">
        {label}
      </div>
      <div className="divide-y divide-blue-100">
        {rows.map(({ k, v }) => (
          <div key={k} className="px-6 py-3.5 grid grid-cols-3 gap-4">
            <span className="text-sm font-semibold text-brand-navy">{k}</span>
            <span className="col-span-2 text-sm text-brand-charcoal leading-relaxed">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stages({ items }) {
  return (
    <div className="space-y-3">
      {items.map((stage) => (
        <div
          key={stage.number}
          className="flex gap-5 p-6 rounded-lg border border-gray-100 bg-gray-50/80 hover:border-brand-blue/20 hover:bg-brand-light/30 transition-colors"
        >
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center text-sm font-bold font-display">
            {stage.number}
          </div>
          <div className="space-y-1">
            <p className="font-bold text-brand-navy">{stage.title}</p>
            <p className="text-brand-charcoal text-sm leading-relaxed">{stage.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Closing({ text }) {
  return (
    <div className="mt-8 p-8 rounded-lg bg-brand-navy text-white">
      <p className="text-lg leading-relaxed">{text}</p>
    </div>
  );
}

function renderBlock(block, i) {
  switch (block.type) {
    case "intro":   return <Intro key={i} text={block.text} />;
    case "p":       return <Paragraph key={i} text={block.text} />;
    case "h2":      return <H2 key={i} text={block.text} />;
    case "h3":      return <H3 key={i} text={block.text} />;
    case "bullets": return <BulletList key={i} items={block.items} />;
    case "callout": return <Callout key={i} label={block.label} rows={block.rows} />;
    case "stages":  return <Stages key={i} items={block.items} />;
    case "closing": return <Closing key={i} text={block.text} />;
    default:        return null;
  }
}

export function BlogPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { openBooking } = useOutletContext();
  const post = BLOGS.find((b) => b.id === id);

  useMeta(
    post ? post.title : "Post Not Found",
    post ? post.excerpt : ""
  );

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-4">
        <h1 className="text-4xl font-display font-bold text-brand-navy">Post Not Found</h1>
        <p className="text-brand-slate text-lg">We could not find that article.</p>
        <button
          onClick={() => navigate("/blog")}
          className="flex items-center gap-2 px-6 py-3 bg-brand-navy text-white rounded-xl font-semibold"
        >
          <ArrowLeft size={16} /> Back to Blog
        </button>
      </div>
    );
  }

  const otherPosts = BLOGS.filter((b) => b.id !== id).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="page-hero bg-brand-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#2457A6_0%,transparent_50%)] opacity-30 pointer-events-none" />
        <div className="section-container relative">
          <motion.div initial="initial" animate="animate" variants={stagger} className="space-y-8">
            <motion.div variants={fadeInUp}>
              <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={15} /> All articles
              </Link>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent-text bg-white/10 border border-white/10 px-3 py-1 rounded-full">
                <Tag size={10} /> {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-gray-400 font-medium uppercase tracking-widest">
                <Clock size={11} /> {post.readingTime}
              </span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                {formatDate(post.publishedDate)}
              </span>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-[1.1] tracking-tight"
            >
              {post.title}
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-sm text-gray-500 border-t border-white/10 pt-6">
              Written for: <span className="text-gray-300">{post.audience}</span>
            </motion.p>
          </motion.div>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-7">
          {post.content.map((block, i) => renderBlock(block, i))}
        </div>
        <div className="mt-20 pt-10 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent-text transition-colors">
            <ArrowLeft size={16} /> Back to all articles
          </Link>
          <button
            onClick={() => openBooking("Data Strategy Consultation")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-navy text-white rounded-xl text-sm font-semibold hover:bg-brand-blue transition-colors"
          >
            Book a discovery call <ArrowRight size={15} />
          </button>
        </div>
      </article>

      <section className="section-spacing bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 -skew-x-12 transform translate-x-1/2 pointer-events-none" />
        <div className="section-container relative">
          <div className="max-w-3xl space-y-8">
            <h2 className="text-sm font-bold text-brand-accent-text uppercase tracking-[0.3em]">
              Let's put this into practice
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold leading-tight">
              Ready to turn your data into{" "}
              <span className="text-brand-accent-text">decisions?</span>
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

      {otherPosts.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="section-container">
            <h2 className="text-2xl font-display font-bold text-brand-navy mb-10">
              More articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherPosts.map((p) => (
                <Link
                  key={p.id}
                  to={"/blog/" + p.id}
                  className="group bg-white rounded-lg border border-gray-100 overflow-hidden hover:shadow-sm transition-all duration-200 flex flex-col"
                >
                  <div className="h-1 bg-gradient-to-r from-brand-blue to-blue-400" />
                  <div className="p-6 flex flex-col flex-grow space-y-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent-text">
                      {p.category}
                    </span>
                    <h3 className="text-base font-display font-bold text-brand-navy leading-snug group-hover:text-brand-accent-text transition-colors flex-grow">
                      {p.title}
                    </h3>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <span className="text-[10px] text-gray-400">{formatDate(p.publishedDate)}</span>
                      <span className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Clock size={10} /> {p.readingTime}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
