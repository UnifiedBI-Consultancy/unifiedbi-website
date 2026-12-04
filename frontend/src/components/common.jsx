import { useState, useEffect, useRef } from "react";

export function LogoImg({ h = 42, reverse = false, compact = false }) {
    if (!reverse && !compact) {
        return <img src="/brand/logo-supplied.png" alt="UnifiedBI Consultancy — From data to direction." width="1686" height="238" className="w-[300px] max-w-full h-auto" />;
    }
    return (
        <span className="brand-lockup">
            <img src={reverse ? "/brand/symbol-reverse.svg" : "/brand/symbol.svg"} alt="" aria-hidden="true" width="160" height="112" style={{ height: h, width: h * 160 / 112 }} />
            <span className={reverse ? "text-white" : "text-brand-navy"}>
                <span className="block text-xl font-bold tracking-tight leading-tight">Unified<span className="text-brand-coral">BI</span>{!compact && " Consultancy"}</span>
                {!compact && <span className="brand-tagline block text-sm mt-1">From data to direction.</span>}
            </span>
        </span>
    );
}

export function FadeIn({ children, delay = 0, style = {} }) {
    const ref = useRef(null);
    const [v, setV] = useState(false);
    useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.1 }); if (ref.current) o.observe(ref.current); return () => o.disconnect(); }, []);
    return <div ref={ref} style={{ ...style, opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(22px)", transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s` }}>{children}</div>;
}

export function Sec({ id, children, bg = "transparent", style = {} }) {
    return <section id={id} className="responsive-section-padding" style={{ background: bg, ...style }}><div style={{ maxWidth: "var(--container-width)", margin: "0 auto" }}>{children}</div></section>;
}
export function SL({ children, light }) { return <div style={{ fontSize: 10, letterSpacing: 4, textTransform: "uppercase", fontWeight: 600, color: light ? "rgba(255,255,255,0.35)" : "var(--primary-blue)", marginBottom: 14 }}>{children}</div>; }
export function ST({ children, light, style = {} }) { return <h2 className="responsive-section-title" style={{ fontWeight: 700, color: light ? "#fff" : "var(--primary-dark)", lineHeight: 1.15, letterSpacing: -0.5, margin: "0 0 18px", ...style }}>{children}</h2>; }
