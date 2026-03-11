"use client";
import { useState } from "react";

const categories = [
  { id: "todos", label: "Todos" },
  { id: "casamento", label: "Casamento" },
  { id: "aniversario", label: "Aniversário" },
  { id: "infantil", label: "Festa Infantil" },
  { id: "corporativo", label: "Corporativo" },
  { id: "formatura", label: "Formatura" },
  { id: "chá", label: "Chá de Bebê" },
];

const templates = [
  {
    id: 1, category: "casamento", name: "Eternal Rose",
    colors: ["#C4A882", "#E8D5B7", "#7A5C3A"],
    desc: "Elegância floral atemporal",
    badge: "Popular",
  },
  {
    id: 2, category: "casamento", name: "Noir & Gold",
    colors: ["#1A1510", "#C9A84C", "#2C2418"],
    desc: "Sofisticação noturna",
    badge: "Exclusivo",
  },
  {
    id: 3, category: "aniversario", name: "Confetti Joy",
    colors: ["#E8C4B0", "#7A8C6E", "#C4704A"],
    desc: "Celebração vibrante",
    badge: null,
  },
  {
    id: 4, category: "infantil", name: "Magic Garden",
    colors: ["#B5D5C5", "#FFD4A8", "#E8A598"],
    desc: "Fantasia e encanto",
    badge: "Novo",
  },
  {
    id: 5, category: "corporativo", name: "Executive",
    colors: ["#1C2B3A", "#4A7FA5", "#E8EDF2"],
    desc: "Presença institucional",
    badge: null,
  },
  {
    id: 6, category: "formatura", name: "Golden Year",
    colors: ["#2C1F14", "#C9A84C", "#F5F0E8"],
    desc: "Conquista memorável",
    badge: "Popular",
  },
  {
    id: 7, category: "chá", name: "Sweet Cloud",
    colors: ["#F2D7E4", "#D4B8E0", "#FAEBD7"],
    desc: "Delicadeza em cada detalhe",
    badge: null,
  },
  {
    id: 8, category: "aniversario", name: "Midnight Luxe",
    colors: ["#0D0D1A", "#9B59B6", "#F0E6FF"],
    desc: "Festa inesquecível",
    badge: "Exclusivo",
  },
  {
    id: 9, category: "casamento", name: "Garden Bloom",
    colors: ["#4A6741", "#C4A882", "#F5EDD8"],
    desc: "Romance ao ar livre",
    badge: null,
  },
];

export default function Templates() {
  const [active, setActive] = useState("todos");
  const [hovered, setHovered] = useState<number | null>(null);

  const filtered = active === "todos" ? templates : templates.filter((t) => t.category === active);

  return (
    <section
      id="modelos"
      style={{
        padding: "120px 40px",
        background: "var(--cream)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative corner */}
      <div
        style={{
          position: "absolute",
          top: -1,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, var(--gold-light), transparent)",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginBottom: 20 }}>
            <div style={{ width: 30, height: 1, background: "var(--gold)" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)" }}>
              Modelos
            </span>
            <div style={{ width: 30, height: 1, background: "var(--gold)" }} />
          </div>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              fontWeight: 300,
              color: "var(--ink)",
              lineHeight: 1.1,
            }}
          >
            Escolha o seu <em style={{ fontStyle: "italic", color: "var(--gold)" }}>estilo</em>
          </h2>
          <p style={{ color: "var(--muted)", marginTop: 16, fontSize: "0.95rem", fontWeight: 300, maxWidth: 480, margin: "16px auto 0" }}>
            Mais de 50 modelos criados por designers especializados em experiências memoráveis.
          </p>
        </div>

        {/* Category filter */}
        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 56,
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem",
                fontWeight: active === cat.id ? 500 : 400,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "8px 20px",
                borderRadius: 2,
                border: active === cat.id ? "1px solid var(--gold)" : "1px solid rgba(26,21,16,0.12)",
                background: active === cat.id ? "var(--ink)" : "transparent",
                color: active === cat.id ? "var(--gold)" : "var(--muted)",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Templates grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {filtered.map((tmpl) => (
            <div
              key={tmpl.id}
              onMouseEnter={() => setHovered(tmpl.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                borderRadius: 4,
                overflow: "hidden",
                cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                transform: hovered === tmpl.id ? "translateY(-6px)" : "translateY(0)",
                boxShadow: hovered === tmpl.id
                  ? "0 20px 60px rgba(26,21,16,0.15)"
                  : "0 2px 16px rgba(26,21,16,0.06)",
              }}
            >
              {/* Template preview */}
              <div
                style={{
                  height: 220,
                  background: `linear-gradient(135deg, ${tmpl.colors[0]} 0%, ${tmpl.colors[1]} 50%, ${tmpl.colors[2]} 100%)`,
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Mock invite UI */}
                <div
                  style={{
                    width: 140,
                    background: "rgba(255,255,255,0.12)",
                    backdropFilter: "blur(8px)",
                    borderRadius: 3,
                    padding: "20px 16px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.25)", margin: "0 auto 10px" }} />
                  <div style={{ height: 6, background: "rgba(255,255,255,0.4)", borderRadius: 3, marginBottom: 8 }} />
                  <div style={{ height: 4, background: "rgba(255,255,255,0.25)", borderRadius: 3, marginBottom: 4, width: "70%", margin: "0 auto 4px" }} />
                  <div style={{ height: 4, background: "rgba(255,255,255,0.2)", borderRadius: 3, width: "50%", margin: "0 auto" }} />
                </div>

                {/* Badge */}
                {tmpl.badge && (
                  <div
                    style={{
                      position: "absolute",
                      top: 14,
                      right: 14,
                      background: tmpl.badge === "Novo" ? "var(--sage)" : tmpl.badge === "Exclusivo" ? "var(--terracotta)" : "var(--gold)",
                      color: "white",
                      fontSize: "0.65rem",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      padding: "4px 10px",
                      borderRadius: 2,
                    }}
                  >
                    {tmpl.badge}
                  </div>
                )}

                {/* Hover overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(26,21,16,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: hovered === tmpl.id ? 1 : 0,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.78rem",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "white",
                      border: "1px solid rgba(255,255,255,0.6)",
                      padding: "10px 24px",
                      borderRadius: 2,
                    }}
                  >
                    Usar Este Modelo
                  </span>
                </div>
              </div>

              {/* Card footer */}
              <div
                style={{
                  background: "var(--warm-white)",
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--ink)" }}>
                    {tmpl.name}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 2 }}>{tmpl.desc}</div>
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  {tmpl.colors.map((c) => (
                    <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, border: "1px solid rgba(0,0,0,0.08)" }} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div style={{ textAlign: "center", marginTop: 52 }}>
          <a
            href="#planos"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.82rem",
              fontWeight: 400,
              color: "var(--ink)",
              textDecoration: "none",
              borderBottom: "1px solid var(--gold)",
              paddingBottom: 2,
              letterSpacing: "0.04em",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink)")}
          >
            Ver todos os 50+ modelos →
          </a>
        </div>
      </div>
    </section>
  );
}
