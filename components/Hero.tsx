"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const orb1 = useRef<HTMLDivElement>(null);
  const orb2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      const w = window.innerWidth, h = window.innerHeight;
      if (orb1.current) {
        orb1.current.style.transform = `translate(${(x / w - 0.5) * 30}px, ${(y / h - 0.5) * 20}px)`;
      }
      if (orb2.current) {
        orb2.current.style.transform = `translate(${(x / w - 0.5) * -20}px, ${(y / h - 0.5) * -15}px)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "var(--warm-white)",
        padding: "120px 24px 80px",
      }}
    >
      {/* Background orbs */}
      <div
        ref={orb1}
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)",
          transition: "transform 0.8s ease",
          pointerEvents: "none",
        }}
      />
      <div
        ref={orb2}
        style={{
          position: "absolute",
          bottom: "5%",
          left: "-5%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(232,196,176,0.15) 0%, transparent 70%)",
          transition: "transform 0.8s ease",
          pointerEvents: "none",
        }}
      />

      {/* Subtle grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
          pointerEvents: "none",
          opacity: 0.4,
        }}
      />

      {/* Thin horizontal line decoration */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32, animation: "fadeIn 1s ease 0.2s both" }}>
        <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
        <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 400 }}>
          Convites Digitais Premium
        </span>
        <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
      </div>

      {/* Main heading */}
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(3.2rem, 8vw, 7rem)",
          fontWeight: 300,
          lineHeight: 1.05,
          textAlign: "center",
          color: "var(--ink)",
          maxWidth: 900,
          animation: "slideUp 1s ease 0.3s both",
        }}
      >
        Convites que <em style={{ fontStyle: "italic", color: "var(--gold)" }}>emocionam</em>
        <br />antes do evento começar
      </h1>

      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "clamp(1rem, 2vw, 1.15rem)",
          fontWeight: 300,
          color: "var(--muted)",
          textAlign: "center",
          maxWidth: 560,
          lineHeight: 1.8,
          marginTop: 28,
          animation: "slideUp 1s ease 0.5s both",
        }}
      >
        Do casamento ao evento corporativo — crie convites digitais deslumbrantes em minutos. Personalize, compartilhe e encante seus convidados.
      </p>

      {/* CTA buttons */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginTop: 48,
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "slideUp 1s ease 0.7s both",
        }}
      >
        <a
          href="#modelos"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 500,
            color: "var(--warm-white)",
            background: "var(--ink)",
            padding: "16px 36px",
            borderRadius: 2,
            textDecoration: "none",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            transition: "all 0.25s ease",
            boxShadow: "0 4px 20px rgba(26,21,16,0.15)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--gold)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--ink)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Ver Modelos
        </a>
        <a
          href="#como-funciona"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 400,
            color: "var(--ink)",
            background: "transparent",
            padding: "16px 36px",
            borderRadius: 2,
            textDecoration: "none",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            border: "1px solid rgba(26,21,16,0.2)",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--gold)";
            e.currentTarget.style.color = "var(--gold)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(26,21,16,0.2)";
            e.currentTarget.style.color = "var(--ink)";
          }}
        >
          Como Funciona
        </a>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "flex",
          gap: "clamp(24px, 6vw, 80px)",
          marginTop: 80,
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "fadeIn 1s ease 1s both",
        }}
      >
        {[
          { n: "12+", label: "Categorias de evento" },
          { n: "50+", label: "Modelos exclusivos" },
          { n: "98%", label: "Convidados satisfeitos" },
          { n: "3min", label: "Para criar seu convite" },
        ].map(({ n, label }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "2.4rem",
                fontWeight: 600,
                color: "var(--ink)",
                lineHeight: 1,
              }}
            >
              {n}
            </div>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.75rem",
                color: "var(--muted)",
                marginTop: 6,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          animation: "bounce 2s ease infinite",
        }}
      >
        <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, transparent, var(--gold))" }} />
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)" }} />
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  );
}
