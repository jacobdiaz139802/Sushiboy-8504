import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: "Home", jp: "ホーム" },
    { href: "/menu", label: "Menu", jp: "メニュー" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(10,8,6,0.97)" : "rgba(10,8,6,0.5)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(201,147,58,0.15)",
      }}
    >
      {/* ── DESKTOP ── */}
      <nav
        className="hidden md:grid max-w-7xl mx-auto px-8 h-20 items-center"
        style={{ gridTemplateColumns: "1fr auto 1fr" }}
      >
        {/* Left links */}
        <div className="flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              <div className="flex flex-col items-center gap-0.5 cursor-pointer group">
                <span
                  className="tracking-[0.2em] uppercase transition-colors duration-200"
                  style={{ fontFamily: "'Cinzel', serif", color: location === l.href ? "var(--gold)" : "var(--text-primary)", fontSize: "0.82rem" }}
                >
                  {l.label}
                </span>
                <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--text-muted)", fontSize: "0.6rem", opacity: 0.7 }}>{l.jp}</span>
                <span className="block h-px w-0 group-hover:w-full transition-all duration-300" style={{ background: "var(--gold)" }} />
              </div>
            </Link>
          ))}
          <a href="/#contact">
            <div className="flex flex-col items-center gap-0.5 cursor-pointer group">
              <span className="tracking-[0.2em] uppercase group-hover:text-amber-300 transition-colors" style={{ fontFamily: "'Cinzel', serif", color: "var(--text-primary)", fontSize: "0.82rem" }}>Our Story</span>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--text-muted)", fontSize: "0.6rem", opacity: 0.7 }}>物語</span>
              <span className="block h-px w-0 group-hover:w-full transition-all duration-300" style={{ background: "var(--gold)" }} />
            </div>
          </a>
        </div>

        {/* Center logo */}
        <Link href="/">
          <div className="flex flex-col items-center cursor-pointer px-6">
            <span className="font-bold leading-none" style={{ fontFamily: "'Cinzel', serif", color: "var(--gold)", fontSize: "1.5rem", letterSpacing: "0.1em" }}>
              SUSHI BOY
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span style={{ fontFamily: "'Cinzel', serif", color: "var(--text-muted)", fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>Japanese Restaurant</span>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--gold-dim)", fontSize: "0.7rem", opacity: 0.7 }}>寿司坊や</span>
            </div>
          </div>
        </Link>

        {/* Right */}
        <div className="flex items-center justify-end">
          <Link href="/menu">
            <button
              className="px-6 py-2 tracking-[0.15em] uppercase transition-all duration-300 hover:scale-105"
              style={{ fontFamily: "'Cinzel', serif", background: "var(--gold)", color: "#0a0806", fontWeight: 700, fontSize: "0.75rem" }}
            >
              Order Now
            </button>
          </Link>
        </div>
      </nav>

      {/* ── MOBILE ── */}
      <nav className="md:hidden flex items-center justify-between px-5 h-16">
        {/* Mobile — just hamburger, no logo (logo is in hero) */}
        <div className="flex-1" />
        <button
          className="flex flex-col justify-center gap-1.5 w-10 h-10 items-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className="block w-6 h-0.5 transition-all duration-300" style={{ background: "var(--gold)", transform: mobileOpen ? "rotate(45deg) translate(4px, 4px)" : "none" }} />
          <span className="block w-6 h-0.5 transition-all duration-300" style={{ background: "var(--gold)", opacity: mobileOpen ? 0 : 1 }} />
          <span className="block w-6 h-0.5 transition-all duration-300" style={{ background: "var(--gold)", transform: mobileOpen ? "rotate(-45deg) translate(4px, -4px)" : "none" }} />
        </button>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden flex flex-col py-6 px-6 gap-1"
          style={{ background: "rgba(10,8,6,0.99)", borderTop: "1px solid var(--border)" }}
        >
          {[...links, { href: "/#contact", label: "Our Story", jp: "物語" }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
              <div className="flex items-center justify-between py-4" style={{ borderBottom: "1px solid var(--border)" }}>
                <span style={{ fontFamily: "'Cinzel', serif", color: l.href === location ? "var(--gold)" : "var(--text-primary)", fontSize: "1rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  {l.label}
                </span>
                <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--gold-dim)", fontSize: "0.9rem", opacity: 0.7 }}>{l.jp}</span>
              </div>
            </a>
          ))}
          <Link href="/menu">
            <button
              className="w-full mt-4 py-4 tracking-[0.2em] uppercase"
              style={{ fontFamily: "'Cinzel', serif", background: "var(--gold)", color: "#0a0806", fontWeight: 700, fontSize: "0.85rem" }}
              onClick={() => setMobileOpen(false)}
            >
              View Full Menu · メニュー
            </button>
          </Link>
        </div>
      )}
    </header>
  );
}
