import { Link } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
import { useMeta } from "../lib/useMeta";

export function NotFoundPage() {
  useMeta("Page not found", "This UnifiedBI Consultancy page could not be found. Explore our services or return to the homepage.");
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center space-y-8">

        <div className="inline-flex items-center justify-center w-20 h-20 rounded-lg bg-brand-light mx-auto">
          <Search size={36} className="text-brand-accent-text" />
        </div>

        <div className="space-y-4">
          <p className="text-xs font-bold text-brand-accent-text uppercase tracking-widest">404</p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy">
            Page not found
          </h1>
          <p className="text-lg text-brand-slate leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-navy text-white rounded-xl font-semibold text-sm hover:bg-brand-charcoal transition-colors"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 text-brand-navy rounded-xl font-semibold text-sm hover:border-brand-blue transition-colors"
          >
            Contact us
          </Link>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-400">
            Looking for something specific?{" "}
            <Link to="/services" className="text-brand-accent-text hover:underline">Services</Link>
            {" · "}
            <Link to="/products" className="text-brand-accent-text hover:underline">Engagements</Link>
            {" · "}
            <Link to="/case-studies" className="text-brand-accent-text hover:underline">Case studies</Link>
          </p>
        </div>

      </div>
    </div>
  );
}
