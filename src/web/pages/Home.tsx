import { Link } from "wouter";
import { useState, useEffect } from "react";

const menuHighlights = [
  {
    name: "Sushi & Sashimi",
    desc: "Chef's selection of the freshest cuts, served traditionally",
    price: "From $18.95",
    img: "/sushi-platter.png",
  },
  {
    name: "Teriyaki Dishes",
    desc: "Glazed to perfection with our signature teriyaki sauce",
    price: "From $14.95",
    img: "/teriyaki-dish.png",
  },
  {
    name: "Tempura",
    desc: "Lightly battered and golden-fried to crispy perfection",
    price: "From $14.95",
    img: "/tempura-dish.png",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-bg.png')", filter: "brightness(0.5)" }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,8,6,0.25) 0%, rgba(10,8,6,0.05) 35%, rgba(10,8,6,0.6) 75%, rgba(10,8,6,1) 100%)",
          }}
        />

        {/* ── LEFT PANEL ── */}
        <div
          className="absolute left-0 top-0 bottom-0 hidden lg:flex flex-col items-center justify-center pointer-events-none"
          style={{ width: "130px", background: "linear-gradient(to right, rgba(10,8,6,0.6), transparent)", borderRight: "1px solid rgba(201,147,58,0.12)" }}
        >
          {/* Top ornament */}
          <div style={{ writingMode: "vertical-rl", display: "flex", flexDirection: "column", alignItems: "center", gap: "28px" }}>
            <span style={{ color: "var(--gold)", fontSize: "1.1rem", opacity: 0.5 }}>✦</span>
            <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, transparent, var(--gold-dim))" }} />
            {/* Main text block */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--gold)", fontSize: "1.5rem", letterSpacing: "0.55em", fontWeight: 400, opacity: 0.9 }}>
                寿司坊や
              </span>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--text-muted)", fontSize: "0.85rem", letterSpacing: "0.5em", fontWeight: 300, opacity: 0.7 }}>
                新鮮な食材
              </span>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--text-muted)", fontSize: "0.85rem", letterSpacing: "0.5em", fontWeight: 300, opacity: 0.7 }}>
                職人の技
              </span>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--text-muted)", fontSize: "0.85rem", letterSpacing: "0.5em", fontWeight: 300, opacity: 0.7 }}>
                本格的な味
              </span>
            </div>
            <div style={{ width: "1px", height: "60px", background: "linear-gradient(to top, transparent, var(--gold-dim))" }} />
            <span style={{ color: "var(--gold)", fontSize: "1.1rem", opacity: 0.5 }}>✦</span>
          </div>
          {/* Label at bottom */}
          <span
            style={{
              position: "absolute",
              bottom: "40px",
              fontFamily: "'Cinzel', serif",
              color: "var(--gold-dim)",
              fontSize: "0.55rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              writingMode: "vertical-rl",
              opacity: 0.6,
            }}
          >
            Garfield · New Jersey
          </span>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div
          className="absolute right-0 top-0 bottom-0 hidden lg:flex flex-col items-center justify-center pointer-events-none"
          style={{ width: "130px", background: "linear-gradient(to left, rgba(10,8,6,0.6), transparent)", borderLeft: "1px solid rgba(201,147,58,0.12)" }}
        >
          <div style={{ writingMode: "vertical-rl", display: "flex", flexDirection: "column", alignItems: "center", gap: "28px" }}>
            <span style={{ color: "var(--gold)", fontSize: "1.1rem", opacity: 0.5 }}>✦</span>
            <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, transparent, var(--gold-dim))" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--gold)", fontSize: "1.5rem", letterSpacing: "0.55em", fontWeight: 400, opacity: 0.9 }}>
                日本料理
              </span>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--text-muted)", fontSize: "0.85rem", letterSpacing: "0.5em", fontWeight: 300, opacity: 0.7 }}>
                こだわりの一皿
              </span>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--text-muted)", fontSize: "0.85rem", letterSpacing: "0.5em", fontWeight: 300, opacity: 0.7 }}>
                伝統の味わい
              </span>
              <span style={{ fontFamily: "'Noto Serif JP', serif", color: "var(--text-muted)", fontSize: "0.85rem", letterSpacing: "0.5em", fontWeight: 300, opacity: 0.7 }}>
                心を込めて
              </span>
            </div>
            <div style={{ width: "1px", height: "60px", background: "linear-gradient(to top, transparent, var(--gold-dim))" }} />
            <span style={{ color: "var(--gold)", fontSize: "1.1rem", opacity: 0.5 }}>✦</span>
          </div>
          <span
            style={{
              position: "absolute",
              bottom: "40px",
              fontFamily: "'Cinzel', serif",
              color: "var(--gold-dim)",
              fontSize: "0.55rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              writingMode: "vertical-rl",
              opacity: 0.6,
            }}
          >
            Est. Sushi Boy · 寿司
          </span>
        </div>

        {/* Decorative top bar */}
        <div
          className="absolute top-28 left-1/2 -translate-x-1/2 flex items-center gap-4 opacity-40 pointer-events-none"
          style={{ width: "min(500px, 60vw)" }}
        >
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold))" }} />
          <span style={{ color: "var(--gold)", fontSize: "0.9rem" }}>✦</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, var(--gold))" }} />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 w-full max-w-3xl mx-auto" style={{ paddingTop: "80px" }}>

          {/* Top label */}
          <div className="flex items-center justify-center gap-5 mb-6 opacity-0 animate-fade-in delay-100">
            <div className="h-px w-12 md:w-20" style={{ background: "linear-gradient(to right, transparent, var(--gold-dim))" }} />
            <p className="text-xs tracking-[0.55em] uppercase" style={{ color: "var(--gold)", fontFamily: "'Cinzel', serif" }}>
              Authentic Japanese Cuisine
            </p>
            <div className="h-px w-12 md:w-20" style={{ background: "linear-gradient(to left, transparent, var(--gold-dim))" }} />
          </div>

          {/* Main title — BIG and spread */}
          <h1
            className="opacity-0 animate-fade-in-up delay-200 leading-none mb-4"
            style={{
              fontFamily: "'Cinzel', serif",
              color: "var(--text-primary)",
              fontSize: "clamp(3.5rem, 9vw, 7.5rem)",
              fontWeight: 700,
              textShadow: "0 0 120px rgba(201,147,58,0.45), 0 4px 40px rgba(0,0,0,0.9)",
              letterSpacing: "0.12em",
              wordSpacing: "0.3em",
            }}
          >
            SUSHI BOY
          </h1>

          {/* Japanese name */}
          <div
            className="opacity-0 animate-fade-in delay-300 mb-3"
            style={{
              fontFamily: "'Noto Serif JP', serif",
              color: "var(--gold)",
              fontSize: "clamp(1.3rem, 3vw, 2.2rem)",
              letterSpacing: "0.8em",
              fontWeight: 300,
              textShadow: "0 0 40px rgba(201,147,58,0.6)",
            }}
          >
            寿司坊や
          </div>

          {/* Subtitle */}
          <div
            className="opacity-0 animate-fade-in delay-400 mb-8"
            style={{
              fontFamily: "'Cinzel', serif",
              color: "var(--text-muted)",
              fontSize: "clamp(0.7rem, 1.2vw, 0.9rem)",
              letterSpacing: "0.6em",
              textTransform: "uppercase",
            }}
          >
            Japanese Restaurant · NJ
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 mb-10 opacity-0 animate-fade-in delay-400">
            <div className="h-px w-20 md:w-40" style={{ background: "linear-gradient(to right, transparent, var(--gold-dim))" }} />
            <span style={{ color: "var(--gold)", fontSize: "1rem" }}>✦</span>
            <div className="h-px w-20 md:w-40" style={{ background: "linear-gradient(to left, transparent, var(--gold-dim))" }} />
          </div>

          <p
            className="mb-12 opacity-0 animate-fade-in-up delay-500 mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "var(--text-primary)",
              fontStyle: "italic",
              lineHeight: 2.1,
              fontSize: "clamp(1.05rem, 1.8vw, 1.35rem)",
              maxWidth: "600px",
            }}
          >
            Where tradition meets artistry — every dish a journey through the flavors of Japan
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up delay-600 px-4 sm:px-0">
            <Link href="/menu" className="w-full sm:w-auto">
              <button
                className="w-full sm:w-auto px-10 py-4 tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{
                  fontFamily: "'Cinzel', serif",
                  background: "var(--gold)",
                  color: "#0a0806",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  boxShadow: "0 0 30px rgba(201,147,58,0.3)",
                }}
              >
                View Menu · メニュー
              </button>
            </Link>
            <a href="#about" className="w-full sm:w-auto">
              <button
                className="w-full sm:w-auto px-10 py-4 tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105"
                style={{
                  fontFamily: "'Cinzel', serif",
                  border: "1px solid var(--gold)",
                  color: "var(--gold)",
                  background: "transparent",
                  fontSize: "0.85rem",
                }}
              >
                Our Story · 物語
              </button>
            </a>
          </div>
        </div>

        {/* Bottom decorative bar */}
        <div
          className="absolute bottom-24 left-1/2 -translate-x-1/2 flex items-center gap-4 opacity-35 pointer-events-none"
          style={{ width: "min(500px, 60vw)" }}
        >
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold))" }} />
          <span style={{ color: "var(--gold)", fontSize: "0.9rem" }}>✦</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, var(--gold))" }} />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span
            className="text-xs tracking-[0.4em] uppercase"
            style={{ fontFamily: "'Cinzel', serif", color: "var(--gold)" }}
          >
            Scroll
          </span>
          <div className="w-px h-10 animate-pulse" style={{ background: "var(--gold)" }} />
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-4"
            style={{ color: "var(--gold)", fontFamily: "'Cinzel', serif" }}
          >
            Our Specialties
          </p>
          <h2
            className="mb-2"
            style={{
              fontFamily: "'Cinzel', serif",
              color: "var(--text-primary)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 300,
            }}
          >
            A Taste of Japan
          </h2>
          <div
            className="mb-1"
            style={{
              fontFamily: "'Noto Serif JP', serif",
              color: "var(--gold-dim)",
              fontSize: "1rem",
              letterSpacing: "0.5em",
              opacity: 0.6,
            }}
          >
            日本の味
          </div>
          <div className="divider-gold max-w-xs mx-auto mt-4">
            <span style={{ color: "var(--gold)" }}>✦</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menuHighlights.map((item) => (
            <div
              key={item.name}
              className="group relative overflow-hidden transition-transform duration-500 hover:-translate-y-2"
              style={{ border: "1px solid var(--border)" }}
            >
              <div className="relative overflow-hidden h-60">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(10,8,6,0.9) 0%, transparent 60%)" }}
                />
              </div>
              <div className="p-7" style={{ background: "var(--bg-card)" }}>
                <h3
                  className="text-xl mb-2"
                  style={{ fontFamily: "'Cinzel', serif", color: "var(--text-primary)" }}
                >
                  {item.name}
                </h3>
                <p
                  className="text-sm mb-4 italic"
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "'Cormorant Garamond', serif",
                    lineHeight: 1.8,
                    fontSize: "1.05rem",
                  }}
                >
                  {item.desc}
                </p>
                <span
                  className="text-sm"
                  style={{ color: "var(--gold)", fontFamily: "'Cinzel', serif" }}
                >
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link href="/menu">
            <button
              className="px-14 py-5 tracking-[0.25em] uppercase transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "'Cinzel', serif",
                border: "1px solid var(--gold)",
                color: "var(--gold)",
                background: "transparent",
                fontSize: "0.9rem",
              }}
            >
              Explore Full Menu · メニューを見る
            </button>
          </Link>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="h-px mx-auto max-w-4xl" style={{ background: "linear-gradient(to right, transparent, var(--gold-dim), transparent)" }} />

      {/* ABOUT */}
      <section id="about" className="py-28 px-6 max-w-5xl mx-auto text-center">
        <p
          className="text-xs tracking-[0.5em] uppercase mb-4"
          style={{ color: "var(--gold)", fontFamily: "'Cinzel', serif" }}
        >
          Our Story · 物語
        </p>
        <h2
          className="mb-2"
          style={{
            fontFamily: "'Cinzel', serif",
            color: "var(--text-primary)",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 300,
          }}
        >
          The Art of Japanese Cuisine
        </h2>
        <div
          className="mb-8"
          style={{
            fontFamily: "'Noto Serif JP', serif",
            color: "var(--gold-dim)",
            fontSize: "0.95rem",
            letterSpacing: "0.5em",
            opacity: 0.6,
          }}
        >
          日本料理の芸術
        </div>
        <div className="divider-gold max-w-xs mx-auto mb-12">
          <span style={{ color: "var(--gold)" }}>✦</span>
        </div>
        <p
          className="mb-6 max-w-3xl mx-auto"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "var(--text-primary)",
            fontStyle: "italic",
            lineHeight: 2.1,
            fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
          }}
        >
          At Sushi Boy, we bring the centuries-old traditions of Japanese
          culinary artistry to your table. Each dish is crafted with the finest
          ingredients, honoring the delicate balance of flavors that defines
          authentic Japanese cuisine.
        </p>
        <p
          className="max-w-2xl mx-auto"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "var(--text-muted)",
            lineHeight: 2,
            fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
          }}
        >
          From our hand-rolled sushi to our slow-glazed teriyaki, every plate
          is a work of art — prepared with passion, served with pride.
        </p>
      </section>

      {/* FULL WIDTH BANNER */}
      <section
        className="relative py-36 text-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f0a05 0%, #1a0e06 50%, #0f0a05 100%)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, var(--gold) 0px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, var(--gold) 0px, transparent 1px, transparent 40px)",
          }}
        />
        <div className="relative z-10">
          <div
            className="mb-3"
            style={{
              fontFamily: "'Noto Serif JP', serif",
              color: "var(--gold-dim)",
              fontSize: "1.2rem",
              letterSpacing: "0.6em",
              opacity: 0.5,
            }}
          >
            ランチスペシャル
          </div>
          <p
            className="text-xs tracking-[0.5em] uppercase mb-4"
            style={{ color: "var(--gold)", fontFamily: "'Cinzel', serif" }}
          >
            Lunch Specials Available
          </p>
          <h2
            className="mb-6"
            style={{
              fontFamily: "'Cinzel', serif",
              color: "var(--text-primary)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 300,
            }}
          >
            Dine In · Take Out
          </h2>
          <p
            className="text-xl mb-12"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "var(--text-muted)",
              fontStyle: "italic",
              fontSize: "1.2rem",
            }}
          >
            Lunch specials from $8.50 · Open daily
          </p>
          <Link href="/menu">
            <button
              className="px-14 py-5 tracking-[0.25em] uppercase transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "'Cinzel', serif",
                background: "var(--gold)",
                color: "#0a0806",
                fontWeight: 700,
                fontSize: "0.9rem",
                boxShadow: "0 0 30px rgba(201,147,58,0.2)",
              }}
            >
              See Lunch Menu
            </button>
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 px-6 max-w-4xl mx-auto text-center">
        <p
          className="text-xs tracking-[0.5em] uppercase mb-4"
          style={{ color: "var(--gold)", fontFamily: "'Cinzel', serif" }}
        >
          Find Us · アクセス
        </p>
        <h2
          className="mb-2"
          style={{
            fontFamily: "'Cinzel', serif",
            color: "var(--text-primary)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 300,
          }}
        >
          Visit Us
        </h2>
        <div
          className="mb-10"
          style={{
            fontFamily: "'Noto Serif JP', serif",
            color: "var(--gold-dim)",
            fontSize: "0.9rem",
            letterSpacing: "0.5em",
            opacity: 0.5,
          }}
        >
          ご来店をお待ちしております
        </div>
        <div className="divider-gold max-w-xs mx-auto mb-14">
          <span style={{ color: "var(--gold)" }}>✦</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              icon: "◎",
              label: "Location",
              jp: "所在地",
              value: "515 Midland Ave\nGarfield, NJ 07026",
            },
            {
              icon: "◉",
              label: "Hours",
              jp: "営業時間",
              value: "Mon–Fri: 11:30am – 10pm\nSat–Sun: 2pm – 10pm",
            },
            {
              icon: "◌",
              label: "Reservations",
              jp: "予約",
              value: "Call us\n(973) 478-5701",
            },
          ].map((c) => (
            <div key={c.label} className="flex flex-col items-center gap-3">
              <span className="text-3xl" style={{ color: "var(--gold)" }}>
                {c.icon}
              </span>
              <p
                className="text-xs tracking-[0.3em] uppercase"
                style={{ color: "var(--gold)", fontFamily: "'Cinzel', serif" }}
              >
                {c.label}
              </p>
              <p
                style={{
                  fontFamily: "'Noto Serif JP', serif",
                  color: "var(--gold-dim)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.3em",
                  opacity: 0.6,
                }}
              >
                {c.jp}
              </p>
              <p
                className="text-base whitespace-pre-line"
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "'Cormorant Garamond', serif",
                  lineHeight: 1.9,
                  fontSize: "1.15rem",
                }}
              >
                {c.value}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
