"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? "14px 40px" : "24px 40px",
        background: scrolled ? "rgba(250,248,244,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.2)" : "none",
        transition: "all 0.4s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 600, color: "var(--ink)", letterSpacing: "0.02em" }}>
        AInvite
        <span style={{ color: "var(--gold)", marginLeft: 2 }}>.</span>
      </div>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: 36, alignItems: "center" }} className="desktop-nav">
        {["Modelos", "Como Funciona", "Planos", "Exemplos"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(" ", "-")}`}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 400,
              color: "var(--muted)",
              textDecoration: "none",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            {item}
          </a>
        ))}
      </div>

      <a
        href="#planos"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.82rem",
          fontWeight: 500,
          color: "var(--warm-white)",
          background: "var(--ink)",
          padding: "10px 24px",
          borderRadius: 2,
          textDecoration: "none",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--gold)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "var(--ink)")}
      >
        Criar Convite
      </a>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
