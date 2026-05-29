const audiences = [
  {
    tag: "Para Empresas",
    headline: "Tu factura vale hoy,\nno en 90 días.",
    body: "Emites la factura, la subes a Factor, y en horas tienes liquidez en tu cuenta. Sin burocracia, sin filas, sin esperas. Tú enfócate en hacer crecer el negocio.",
    features: [
      "Validación OCR automática",
      "Ofertas de múltiples ejecutivos",
      "Liquidez en menos de 24h",
      "Sin garantías adicionales requeridas",
    ],
    cta: "Registrar mi empresa",
    accent: "rgba(255,255,255,0.9)",
    bg: "rgba(255,255,255,0.04)",
  },
  {
    tag: "Para Ejecutivos",
    headline: "Activos verificados.\nRetornos reales.",
    body: "Accede a una red de facturas validadas de empresas reales. Evalúa el riesgo con data confiable y despliega tu capital con confianza y control total.",
    features: [
      "Facturas verificadas con OCR + SII",
      "Historial crediticio del emisor",
      "Diversifica entre múltiples operaciones",
      "Retornos de corto plazo transparentes",
    ],
    cta: "Unirme como ejecutivo",
    accent: "var(--teal)",
    bg: "rgba(0,191,165,0.04)",
  },
];

export default function AudienceCards() {
  return (
    <section id="audience" className="section-container py-28">
      <div className="text-center mb-20">
        <p
          className="text-xs font-semibold tracking-widest uppercase mb-4"
          style={{ color: "var(--teal)" }}
        >
          La red
        </p>
        <h2
          className="text-white"
          style={{
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            letterSpacing: "-0.03em",
          }}
        >
          Dos lados del mercado.
          <br />Un solo punto de encuentro.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {audiences.map((a) => (
          <div
            key={a.tag}
            className="rounded-3xl p-10 flex flex-col gap-6 transition-all duration-300"
            style={{
              background: a.bg,
              border: `1px solid ${a.accent === "var(--teal)" ? "rgba(0,191,165,0.2)" : "rgba(255,255,255,0.08)"}`,
            }}
          >
            {/* Tag */}
            <span
              className="inline-block self-start px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
              style={{
                background:
                  a.accent === "var(--teal)"
                    ? "rgba(0,191,165,0.15)"
                    : "rgba(255,255,255,0.07)",
                color: a.accent,
              }}
            >
              {a.tag}
            </span>

            {/* Headline */}
            <h3
              className="text-white"
              style={{
                fontWeight: 800,
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                whiteSpace: "pre-line",
              }}
            >
              {a.headline}
            </h3>

            {/* Body */}
            <p style={{ color: "var(--ink-muted)", lineHeight: 1.75, fontSize: "0.95rem" }}>
              {a.body}
            </p>

            {/* Features */}
            <ul className="flex flex-col gap-2">
              {a.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold"
                    style={{
                      background: a.accent === "var(--teal)" ? "rgba(0,191,165,0.2)" : "rgba(255,255,255,0.1)",
                      color: a.accent,
                    }}
                  >
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="#waitlist"
              className={`self-start mt-2 px-6 py-3 rounded-full text-sm font-bold inline-block transition-all duration-200 ${
                a.accent === "var(--teal)" ? "btn-teal" : "btn-ghost"
              }`}
            >
              {a.cta} →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
