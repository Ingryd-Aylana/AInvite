"use client";
import { useState } from "react";

const plans = [
  {
    name: "Essencial",
    price: { mensal: 29, anual: 22 },
    desc: "Para eventos íntimos e celebrações especiais",
    color: "var(--cream)",
    accent: "var(--muted)",
    featured: false,
    features: [
      "1 convite ativo",
      "Até 100 convidados",
      "3 modelos por categoria",
      "Confirmação de presença (RSVP)",
      "Compartilhamento via link",
      "Suporte por e-mail",
    ],
    notIncluded: ["Painel admin avançado", "Fotos ilimitadas", "QR Code personalizado"],
  },
  {
    name: "Premium",
    price: { mensal: 59, anual: 44 },
    desc: "O favorito para grandes celebrações",
    color: "var(--ink)",
    accent: "var(--gold)",
    featured: true,
    features: [
      "3 convites ativos",
      "Convidados ilimitados",
      "Todos os modelos",
      "RSVP com perguntas personalizadas",
      "Painel admin avançado",
      "Fotos ilimitadas na galeria",
      "QR Code personalizado",
      "Suporte prioritário",
    ],
    notIncluded: [],
  },
  {
    name: "Evento",
    price: { mensal: 119, anual: 89 },
    desc: "Para eventos corporativos e produções profissionais",
    color: "var(--cream)",
    accent: "var(--muted)",
    featured: false,
    features: [
      "10 convites ativos",
      "Convidados ilimitados",
      "Todos os modelos + exclusivos",
      "RSVP avançado com relatórios",
      "Domínio personalizado",
      "White label (sem marca Invitly)",
      "API de integração",
      "Gerente de conta dedicado",
    ],
    notIncluded: [],
  },
];

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="6.5" stroke="currentColor" strokeOpacity="0.3" />
    <path d="M4 7l2.5 2.5 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const X = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M5 5l4 4M9 5l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function Pricing() {
  const [billing, setBilling] = useState<"mensal" | "anual">("anual");

  return (
    <section
      id="planos"
      style={{
        padding: "120px 40px",
        background: "var(--cream)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginBottom: 20 }}>
            <div style={{ width: 30, height: 1, background: "var(--gold)" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)" }}>
              Planos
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
            Investimento que <em style={{ fontStyle: "italic", color: "var(--gold)" }}>vale cada centavo</em>
          </h2>

          {/* Billing toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginTop: 36 }}>
            <span style={{ fontSize: "0.82rem", color: billing === "mensal" ? "var(--ink)" : "var(--muted)", fontWeight: billing === "mensal" ? 500 : 300 }}>
              Mensal
            </span>
            <button
              onClick={() => setBilling(billing === "mensal" ? "anual" : "mensal")}
              style={{
                width: 48,
                height: 26,
                borderRadius: 13,
                background: billing === "anual" ? "var(--ink)" : "rgba(26,21,16,0.15)",
                border: "none",
                cursor: "pointer",
                position: "relative",
                transition: "background 0.3s",
                padding: 0,
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: billing === "anual" ? "var(--gold)" : "var(--warm-white)",
                  position: "absolute",
                  top: 3,
                  left: billing === "anual" ? 25 : 3,
                  transition: "left 0.3s, background 0.3s",
                }}
              />
            </button>
            <span style={{ fontSize: "0.82rem", color: billing === "anual" ? "var(--ink)" : "var(--muted)", fontWeight: billing === "anual" ? 500 : 300 }}>
              Anual
              <span
                style={{
                  marginLeft: 8,
                  fontSize: "0.68rem",
                  background: "var(--sage)",
                  color: "white",
                  padding: "2px 8px",
                  borderRadius: 10,
                  letterSpacing: "0.04em",
                  fontWeight: 500,
                }}
              >
                -25%
              </span>
            </span>
          </div>
        </div>

        {/* Plans grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: plan.color,
                borderRadius: 4,
                padding: "44px 36px",
                position: "relative",
                border: plan.featured ? "1px solid rgba(201,168,76,0.3)" : "1px solid rgba(26,21,16,0.06)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 24px 60px rgba(26,21,16,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Featured badge */}
              {plan.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: -1,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "var(--gold)",
                    color: "var(--ink)",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "5px 16px",
                    borderRadius: "0 0 4px 4px",
                  }}
                >
                  Mais Popular
                </div>
              )}

              {/* Plan name */}
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.6rem",
                  fontWeight: 600,
                  color: plan.featured ? "var(--warm-white)" : "var(--ink)",
                  marginBottom: 8,
                }}
              >
                {plan.name}
              </div>
              <div style={{ fontSize: "0.8rem", color: plan.featured ? "rgba(250,248,244,0.5)" : "var(--muted)", marginBottom: 32, fontWeight: 300 }}>
                {plan.desc}
              </div>

              {/* Price */}
              <div style={{ marginBottom: 36 }}>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "0.9rem",
                    color: plan.featured ? "rgba(250,248,244,0.6)" : "var(--muted)",
                    verticalAlign: "super",
                  }}
                >
                  R$
                </span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "3.2rem",
                    fontWeight: 300,
                    color: plan.featured ? "var(--warm-white)" : "var(--ink)",
                    lineHeight: 1,
                    margin: "0 4px",
                  }}
                >
                  {plan.price[billing]}
                </span>
                <span style={{ fontSize: "0.78rem", color: plan.featured ? "rgba(250,248,244,0.5)" : "var(--muted)" }}>/mês</span>
              </div>

              {/* CTA */}
              <a
                href="#"
                style={{
                  display: "block",
                  textAlign: "center",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.82rem",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  padding: "14px 24px",
                  borderRadius: 2,
                  marginBottom: 36,
                  background: plan.featured ? "var(--gold)" : "transparent",
                  color: plan.featured ? "var(--ink)" : (plan.color === "var(--ink)" ? "var(--warm-white)" : "var(--ink)"),
                  border: plan.featured ? "none" : "1px solid rgba(26,21,16,0.2)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  if (plan.featured) {
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(201,168,76,0.3)";
                  } else {
                    e.currentTarget.style.background = "var(--ink)";
                    e.currentTarget.style.color = "var(--warm-white)";
                    e.currentTarget.style.borderColor = "var(--ink)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  if (!plan.featured) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--ink)";
                    e.currentTarget.style.borderColor = "rgba(26,21,16,0.2)";
                  }
                }}
              >
                Escolher Plano
              </a>

              {/* Divider */}
              <div style={{ height: 1, background: plan.featured ? "rgba(250,248,244,0.1)" : "rgba(26,21,16,0.08)", marginBottom: 28 }} />

              {/* Features */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {plan.features.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: plan.featured ? "var(--gold)" : "var(--sage)", flexShrink: 0 }}>
                      <Check />
                    </span>
                    <span style={{ fontSize: "0.84rem", color: plan.featured ? "rgba(250,248,244,0.8)" : "var(--ink)", fontWeight: 300 }}>
                      {f}
                    </span>
                  </div>
                ))}
                {plan.notIncluded.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: "var(--muted)", opacity: 0.4, flexShrink: 0 }}>
                      <X />
                    </span>
                    <span style={{ fontSize: "0.84rem", color: "var(--muted)", opacity: 0.5, fontWeight: 300 }}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Trust note */}
        <p style={{ textAlign: "center", marginTop: 36, fontSize: "0.8rem", color: "var(--muted)", fontWeight: 300 }}>
          ✦ Pagamento seguro via Stripe · Cancele quando quiser · Garantia de 7 dias
        </p>
      </div>
    </section>
  );
}
