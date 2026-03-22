import { Link } from "wouter";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#070504",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div
              className="text-2xl font-bold mb-1"
              style={{
                fontFamily: "'Cinzel', serif",
                color: "var(--gold)",
              }}
            >
              SUSHI BOY
            </div>
            <div
              className="text-xs tracking-[0.35em] uppercase"
              style={{
                fontFamily: "'Cinzel', serif",
                color: "var(--text-muted)",
              }}
            >
              Japanese Restaurant
            </div>
          </div>

          <div className="flex items-center gap-8">
            {[
              { href: "/", label: "Home" },
              { href: "/menu", label: "Menu" },
            ].map((l) => (
              <Link key={l.href} href={l.href}>
                <span
                  className="text-xs tracking-[0.25em] uppercase cursor-pointer hover:text-amber-300 transition-colors"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: "var(--text-muted)",
                  }}
                >
                  {l.label}
                </span>
              </Link>
            ))}
            <a href="/#contact">
              <span
                className="text-xs tracking-[0.25em] uppercase cursor-pointer hover:text-amber-300 transition-colors"
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "var(--text-muted)",
                }}
              >
                Contact
              </span>
            </a>
          </div>

          <div
            className="text-center"
            style={{
              fontFamily: "'Noto Serif JP', serif",
              color: "var(--gold-dim)",
              fontSize: "1.5rem",
              opacity: 0.5,
              letterSpacing: "0.4em",
            }}
          >
            寿司坊や
          </div>
        </div>

        <div
          className="h-px my-8"
          style={{
            background:
              "linear-gradient(to right, transparent, var(--border), transparent)",
          }}
        />

        <p
          className="text-center text-xs"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "var(--text-muted)",
            letterSpacing: "0.1em",
          }}
        >
          © {new Date().getFullYear()} Sushi Boy Japanese Restaurant. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
