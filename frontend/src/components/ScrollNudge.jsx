import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";

/**
 * ScrollNudge — appears after user scrolls 70% of the page.
 * Props:
 *   onBook  — callback to open the booking modal
 *   label   — optional headline override
 */
export function ScrollNudge({ onBook, label = "Ready to get started?" }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    const handleScroll = () => {
      const scrolled = window.scrollY + window.innerHeight;
      const total = document.documentElement.scrollHeight;
      if (scrolled / total >= 0.70) {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed]);

  const dismiss = () => {
    setVisible(false);
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-24 left-0 right-0 z-40 flex justify-center px-4"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="w-full max-w-xl bg-brand-navy text-white rounded-lg px-6 py-4 shadow-sm shadow-black/30 flex items-center gap-4">
            <div className="flex-grow min-w-0">
              <p className="font-bold text-sm leading-tight">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">30-minute introduction · No obligation</p>
            </div>
            <button
              onClick={() => { onBook(); dismiss(); }}
              className="shrink-0 px-4 py-2.5 bg-brand-blue hover:bg-brand-charcoal text-white rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              Get in touch <ArrowRight size={14} />
            </button>
            <button
              onClick={dismiss}
              className="shrink-0 p-1.5 text-gray-400 hover:text-white transition-colors"
              aria-label="Dismiss"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
