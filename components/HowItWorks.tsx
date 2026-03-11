"use client";

const steps = [
  {
    n: "01",
    title: "Escolha o Modelo",
    desc: "Navegue pela nossa biblioteca de modelos organizados por tipo de evento. Cada design foi criado por especialistas para causar a melhor impressão.",
    icon: "◈",
  },
  {
    n: "02",
    title: "Personalize",
    desc: "Preencha os dados do evento — nome, data, local, mensagem personalizada e fotos. Veja as mudanças em tempo real antes de publicar.",
    icon: "◉",
  },
  {
    n: "03",
    title: "Escolha o Plano",
    desc: "Selecione o plano ideal para o tamanho e necessidades do seu evento. Do básico ao premium com confirmações de presença ilimitadas.",
    icon: "◎",
  },
  {
    n: "04",
    title: "Receba o Link",
    desc: "Após o pagamento, receba imediatamente o link do convite e o painel admin. Compartilhe via WhatsApp, Instagram ou e-mail em segundos.",
    icon: "◍",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      style={{
        padding: "120px 40px",
        background: "var(--warm-white)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 80, flexWrap: "wrap", gap: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              <div style={{ width: 30, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)" }}>
                Como Funciona
              </span>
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
              Do zero ao convite<br />
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>em 4 passos</em>
            </h2>
          </div>
          <p style={{ color: "var(--muted)", fontSize: "0.95rem", fontWeight: 300, maxWidth: 340, lineHeight: 1.8 }}>
            Processo simplificado para que você foque no que importa: celebrar.
          </p>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 1,
            background: "rgba(26,21,16,0.06)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          {steps.map((step, i) => (
            <div
              key={step.n}
              style={{
                background: "var(--warm-white)",
                padding: "48px 36px",
                position: "relative",
                transition: "background 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--cream)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--warm-white)")}
            >
              {/* Step number */}
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "5rem",
                  fontWeight: 300,
                  color: "rgba(201,168,76,0.15)",
                  lineHeight: 1,
                  position: "absolute",
                  top: 24,
                  right: 28,
                  letterSpacing: "-0.02em",
                }}
              >
                {step.n}
              </div>

              {/* Icon */}
              <div
                style={{
                  fontSize: "1.8rem",
                  color: "var(--gold)",
                  marginBottom: 24,
                  display: "block",
                }}
              >
                {step.icon}
              </div>

              {/* Content */}
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "var(--ink)",
                  marginBottom: 14,
                  lineHeight: 1.2,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.88rem",
                  color: "var(--muted)",
                  lineHeight: 1.8,
                  fontWeight: 300,
                }}
              >
                {step.desc}
              </p>

              {/* Arrow connector */}
              {i < steps.length - 1 && (
                <div
                  style={{
                    position: "absolute",
                    right: -14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 28,
                    height: 28,
                    background: "var(--cream)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.7rem",
                    color: "var(--gold)",
                    zIndex: 2,
                    border: "1px solid rgba(201,168,76,0.3)",
                  }}
                  className="connector"
                >
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          style={{
            marginTop: 64,
            padding: "48px 56px",
            background: "var(--ink)",
            borderRadius: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "2rem",
                fontWeight: 400,
                color: "var(--warm-white)",
                marginBottom: 8,
              }}
            >
              Pronto para criar algo <em style={{ color: "var(--gold)" }}>memorável?</em>
            </h3>
            <p style={{ fontSize: "0.88rem", color: "rgba(250,248,244,0.5)", fontWeight: 300 }}>
              Junte-se a milhares de anfitriões que já encantaram seus convidados.
            </p>
          </div>
          <a
            href="#modelos"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.82rem",
              fontWeight: 500,
              color: "var(--ink)",
              background: "var(--gold)",
              padding: "16px 36px",
              borderRadius: 2,
              textDecoration: "none",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            Começar Agora
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .connector { display: none !important; }
        }
      `}</style>
    </section>
  );
}
