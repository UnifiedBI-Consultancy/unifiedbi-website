import { useState, useEffect, useCallback, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Menu, X, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BookingPage } from "./BookingModal";
import { LogoImg } from "./common";

const NAV_LINKS = [
  { label: "Services", to: "/services" },
  { label: "Solutions", to: "/solutions" },
  { label: "Insights", to: "/blog" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const COMPANY_LINKS = [
  ...NAV_LINKS.slice(2),
  { label: "Products", to: "/products" },
  { label: "Illustrative case studies", to: "/case-studies" },
];

export function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubject, setBookingSubject] = useState(null);
  const [menuPath, setMenuPath] = useState(null);
  const { pathname } = useLocation();
  const mobileMenuOpen = menuPath === pathname;
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  const openBooking = useCallback((subject = null) => {
    setBookingSubject(subject);
    setBookingOpen(true);
    setMenuPath(null);
  }, []);
  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    setBookingSubject(null);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const controls = () => [...menuRef.current.querySelectorAll("a[href], button")];
    controls()[0]?.focus();
    const handleKey = (event) => {
      if (event.key === "Escape") setMenuPath(null);
      if (event.key !== "Tab") return;
      const items = controls();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuPath(null);
    };
    desktop.addEventListener("change", closeOnDesktop);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", closeOnDesktop);
      toggle?.focus();
    };
  }, [mobileMenuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <a href="#main-content" className="skip-link">Skip to content</a>
        {bookingOpen && (
          <BookingPage onClose={closeBooking} subject={bookingSubject} />
        )}

        <header className={`fixed inset-x-0 top-0 z-50 bg-white border-b transition-shadow duration-200 ${scrolled ? "border-brand-border shadow-sm" : "border-transparent"}`}>
          <div className="section-container h-20 flex justify-between items-center gap-4">
            <Link to="/" aria-label="UnifiedBI Consultancy home" className="min-w-0">
              <span className="hidden sm:block"><LogoImg /></span>
              <span className="sm:hidden"><LogoImg compact /></span>
            </Link>
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5">
              {NAV_LINKS.map((link) => (
                <Link key={link.to} to={link.to} aria-current={pathname.startsWith(link.to) ? "page" : undefined}
                  className={`text-sm font-medium py-3 hover:text-brand-accent-text transition-colors ${pathname.startsWith(link.to) ? "text-brand-accent-text" : "text-brand-navy"}`}>
                  {link.label}
                </Link>
              ))}
              <button onClick={() => openBooking()} className="btn-primary text-sm whitespace-nowrap">
                Book consultation
              </button>
            </nav>
            <button ref={toggleRef} onClick={() => setMenuPath(pathname)} className="lg:hidden p-3 text-brand-navy"
              aria-label="Open navigation menu" aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation">
              <Menu size={24} />
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div ref={menuRef} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Navigation menu"
            className="fixed inset-0 z-[70] bg-white flex flex-col lg:hidden">
            <div className="px-4 h-20 flex items-center justify-between border-b border-brand-border shrink-0">
              <LogoImg compact />
              <button onClick={() => setMenuPath(null)} className="p-3 text-brand-navy" aria-label="Close navigation menu"><X size={24} /></button>
            </div>
            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto p-6 flex flex-col gap-1">
              {[{ label: "Home", to: "/" }, ...NAV_LINKS, { label: "Products", to: "/products" }, { label: "Case studies", to: "/case-studies" }].map((link) => (
                <Link key={link.to} to={link.to} onClick={() => setMenuPath(null)} aria-current={pathname === link.to ? "page" : undefined}
                  className={`py-3 text-xl font-medium ${pathname === link.to ? "text-brand-accent-text" : "text-brand-navy"}`}>{link.label}</Link>
              ))}
              <a href="mailto:info@unifiedbiconsultancy.com" className="py-4 mt-4 text-sm break-all text-brand-slate">info@unifiedbiconsultancy.com</a>
            </nav>
            <div className="p-6 border-t border-brand-border">
              <button onClick={() => openBooking()} className="btn-primary w-full">Book consultation</button>
            </div>
          </div>
        )}

        <main id="main-content" tabIndex={-1} className="flex-grow pt-20 min-w-0">
          <Outlet context={{ setBookingOpen, openBooking }} />
        </main>

        <footer className="bg-brand-navy text-white border-t-4 border-brand-coral">
          <div className="section-container pt-16 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">
              <div className="md:col-span-2 space-y-6">
                <Link to="/" aria-label="UnifiedBI Consultancy home"><LogoImg reverse /></Link>
                <p className="text-sm text-gray-400 leading-relaxed max-w-md">
                  Clarity from complexity. We bring data engineering, business intelligence,
                  data science and digital transformation together to help you act with confidence.
                </p>
                <div className="space-y-3 text-sm text-gray-400">
                  <a href="mailto:info@unifiedbiconsultancy.com" className="flex items-center gap-3 hover:text-white break-all"><Mail size={16} className="shrink-0" /> info@unifiedbiconsultancy.com</a>
                  <a href="tel:+254707498163" className="flex items-center gap-3 hover:text-white"><Phone size={16} /> +254 707 498 163</a>
                  <p className="flex items-center gap-3"><MapPin size={16} /> Nairobi, Kenya</p>
                </div>
              </div>
              <div>
                <h2 className="text-base font-semibold mb-5">What we do</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    { label: "Data engineering", to: "/services/engineering" },
                    { label: "Business intelligence", to: "/services/bi" },
                    { label: "Data science & AI", to: "/services/ml" },
                    { label: "Digital transformation", to: "/services/transformation" },
                    { label: "Governance & advisory", to: "/services/governance" },
                  ].map((link) => <li key={link.to}><Link to={link.to} className="hover:text-white inline-block py-1">{link.label}</Link></li>)}
                </ul>
              </div>
              <div>
                <h2 className="text-base font-semibold mb-5">Company</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {COMPANY_LINKS.map((link) => <li key={link.to}><Link to={link.to} className="hover:text-white inline-block py-1">{link.label}</Link></li>)}
                </ul>
              </div>
            </div>
            <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row gap-4 justify-between text-xs text-gray-400">
              <p>&copy; {new Date().getFullYear()} UnifiedBI Consultancy. All rights reserved.</p>
              <nav aria-label="Legal" className="flex flex-wrap gap-6">
                <Link to="/privacy" className="hover:text-white">Privacy</Link>
                <Link to="/terms" className="hover:text-white">Terms</Link>
                <Link to="/security" className="hover:text-white">Security</Link>
              </nav>
            </div>
          </div>
        </footer>
        <a href="https://wa.me/254707498163?text=Hello%20UnifiedBI%20Consultancy%2C%20I%27d%20like%20to%20discuss%20a%20data%20challenge."
          target="_blank" rel="noopener noreferrer" aria-label="Contact UnifiedBI Consultancy on WhatsApp"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-brand-navy text-white border border-white/30 rounded-lg shadow-sm flex items-center justify-center hover:bg-brand-charcoal">
          <ArrowUpRight size={24} />
        </a>
      </div>
    </MotionConfig>
  );
}
