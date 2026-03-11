"use client";

const testimonials = [
  {
    quote: "Enviamos o convite pelo WhatsApp e em horas já tínhamos 80% das confirmações. A página ficou mais bonita do que qualquer convite físico que já fizemos.",
    name: "Mariana Costa",
    event: "Casamento · São Paulo",
    initials: "MC",
    color: "#C4A882",
  },
  {
    quote: "Usamos para o evento anual da empresa com 400 convidados. O painel admin foi fundamental para controlar as confirmações. Recomendo sem hesitar.",
    name: "Rafael Torres",
    event: "Evento Corporativo · Rio de Janeiro",
    initials: "RT",
    color: "#4A7FA5",
  },
  {
    quote: "A festa da minha filha ficou incrível. Todos os parentes adoraram o convite digital — minha sogra pediu para eu fazer o dela também!",
    name: "Juliana Mendes",
    event: "Festa Infantil · Belo Horizonte",
    initials: "JM",
    color: "#B5D5C5",
  },
  {
    quote: "Em 10 minutos o convite estava pronto e compartilhado. A qualidade dos modelos é impressionante, parece coisa de designer profissional.",
    name: "Pedro Alves",
    event: "Aniversário · Curitiba",
    initials: "PA",
    color: "#C4704A",
  },
];

export default function Testimonials() {
  return (
    <section
      style={{
        padding: "120px 40px",
        background: "var(--warm-white)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative text */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "20vw",
          fontWeight: 300,
          color: "rgba(201,168,76,0.04)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          lineHeight: 1,
        }}
      >
        amor
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginBottom: 20 }}>
            <div style={{ width: 30, height: 1, background: "var(--gold)" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)" }}>
              Depoimentos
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
            Histórias que nos<br />
            <em style={{ fontStyle: "italic", color: "var(--gold)" }}>inspiram cada dia</em>
          </h2>
        </div>

        {/* Testimonials grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              style={{
                background: "var(--cream)",
                borderRadius: 4,
                padding: "36px 32px",
                position: "relative",
                border: "1px solid rgba(26,21,16,0.05)",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              {/* Quote mark */}
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "4rem",
                  color: "var(--gold)",
                  lineHeight: 0.8,
                  marginBottom: 20,
                  opacity: 0.6,
                }}
              >
                "
              </div>

              {/* Stars */}
              <div style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: 2, marginBottom: 16 }}>
                ★★★★★
              </div>

              {/* Quote */}
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  color: "var(--ink)",
                  lineHeight: 1.8,
                  fontWeight: 300,
                  marginBottom: 28,
                  fontStyle: "italic",
                }}
              >
                {t.quote}
              </p>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: t.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "white",
                    flexShrink: 0,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: "var(--ink)" }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "var(--muted)", marginTop: 2 }}>
                    {t.event}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
