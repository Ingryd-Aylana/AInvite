"use client";
export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--deep)",
        padding: "80px 40px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(201,168,76,0.4), transparent)" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Main footer row */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 60, flexWrap: "wrap" }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 600, color: "var(--warm-white)", marginBottom: 16 }}>
              AInvite<span style={{ color: "var(--gold)" }}>.</span>
            </div>
            <p style={{ fontSize: "0.85rem", color: "rgba(250,248,244,0.4)", lineHeight: 1.8, fontWeight: 300, maxWidth: 280 }}>
              Criamos convites digitais que transformam o momento do convite em parte da experiência.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
              {["ig", "fb", "tw", "wpp"].map((s) => (
                <div
                  key={s}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1px solid rgba(250,248,244,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.65rem",
                    color: "rgba(250,248,244,0.4)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.color = "var(--gold)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(250,248,244,0.1)";
                    e.currentTarget.style.color = "rgba(250,248,244,0.4)";
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Produto", links: ["Modelos", "Como Funciona", "Planos", "Exemplos", "Novidades"] },
            { title: "Empresa", links: ["Sobre nós", "Blog", "Parceiros", "Carreiras", "Contato"] },
            { title: "Legal", links: ["Privacidade", "Termos de Uso", "Cookies", "LGPD"] },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 20, fontWeight: 500 }}>
                {col.title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{ fontSize: "0.84rem", color: "rgba(250,248,244,0.4)", textDecoration: "none", fontWeight: 300, transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--warm-white)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,248,244,0.4)")}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(250,248,244,0.06)",
            paddingTop: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ fontSize: "0.76rem", color: "rgba(250,248,244,0.25)", fontWeight: 300 }}>
            © 2025 AInvite. Todos os direitos reservados. Feito com ✦ no Brasil.
          </p>
          <p style={{ fontSize: "0.76rem", color: "rgba(250,248,244,0.25)", fontWeight: 300 }}>
            Pagamentos seguros via Stripe
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
