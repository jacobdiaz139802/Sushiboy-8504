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
        background: scrolled ? "rgba(10,8,6,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <div className="flex flex-col cursor-pointer group">
            <span
              className="text-3xl font-bold leading-none tracking-wider"
              style={{
                fontFamily: "'Cinzel', serif",
                color: "var(--gold)",
              }}
            >
              SUSHI BOY
            </span>
            <div className="flex items-center gap-3 mt-1">
              <span
                className="text-xs tracking-[0.35em] uppercase"
                style={{ fontFamily: "'Cinzel', serif", color: "var(--text-muted)" }}
              >
                Japanese Restaurant
              </span>
              <span
                style={{
                  fontFamily: "'Noto Serif JP', serif",
                  color: "var(--gold-dim)",
                  fontSize: "0.85rem",
                  opacity: 0.7,
                }}
              >
                寿司坊や
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-12">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              <div className="flex flex-col items-center gap-0.5 cursor-pointer group">
                <span
                  className="text-base tracking-[0.25em] uppercase transition-colors duration-200"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: location === l.href ? "var(--gold)" : "var(--text-primary)",
                    fontSize: "0.95rem",
                  }}
                >
                  {l.label}
                </span>
                <span
                  className="transition-colors duration-200"
                  style={{
                    fontFamily: "'Noto Serif JP', serif",
                    color: location === l.href ? "var(--gold-dim)" : "var(--text-muted)",
                    fontSize: "0.7rem",
                    opacity: 0.7,
                  }}
                >
                  {l.jp}
                </span>
                <span
                  className="block h-px w-0 group-hover:w-full transition-all duration-300"
                  style={{ background: "var(--gold)" }}
                />
              </div>
            </Link>
          ))}
          <a href="/#contact">
            <div className="flex flex-col items-center gap-0.5 cursor-pointer group">
              <span
                className="text-base tracking-[0.25em] uppercase transition-colors duration-200 group-hover:text-amber-300"
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "var(--text-primary)",
                  fontSize: "0.95rem",
                }}
              >
                Our Story
              </span>
              <span
                style={{
                  fontFamily: "'Noto Serif JP', serif",
                  color: "var(--text-muted)",
                  fontSize: "0.7rem",
                  opacity: 0.7,
                }}
              >
                物語
              </span>
              <span
                className="block h-px w-0 group-hover:w-full transition-all duration-300"
                style={{ background: "var(--gold)" }}
              />
            </div>
          </a>
          <Link href="/menu">
            <button
              className="px-7 py-3 text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{
                fontFamily: "'Cinzel', serif",
                background: "var(--gold)",
                color: "#0a0806",
                fontWeight: 700,
                fontSize: "0.85rem",
                boxShadow: "0 0 20px rgba(201,147,58,0.2)",
              }}
            >
              Order Now
            </button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-7 h-0.5 transition-all duration-300"
              style={{ background: "var(--gold)" }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden py-8 px-8 flex flex-col gap-6"
          style={{
            background: "rgba(10,8,6,0.98)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              <div
                className="flex items-center gap-4 py-2 cursor-pointer"
                onClick={() => setMobileOpen(false)}
              >
                <span
                  className="text-xl tracking-[0.2em] uppercase"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: location === l.href ? "var(--gold)" : "var(--text-primary)",
                  }}
                >
                  {l.label}
                </span>
                <span
                  style={{
                    fontFamily: "'Noto Serif JP', serif",
                    color: "var(--gold-dim)",
                    fontSize: "1rem",
                    opacity: 0.6,
                  }}
                >
                  {l.jp}
                </span>
              </div>
            </Link>
          ))}
          <a href="/#contact" onClick={() => setMobileOpen(false)}>
            <div className="flex items-center gap-4 py-2 cursor-pointer">
              <span
                className="text-xl tracking-[0.2em] uppercase"
                style={{ fontFamily: "'Cinzel', serif", color: "var(--text-primary)" }}
              >
                Our Story
              </span>
              <span
                style={{
                  fontFamily: "'Noto Serif JP', serif",
                  color: "var(--gold-dim)",
                  fontSize: "1rem",
                  opacity: 0.6,
                }}
              >
                物語
              </span>
            </div>
          </a>
        </div>
      )}
    </header>
  );
}
