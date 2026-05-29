const pillars = [
  {
    icon: "◈",
    title: "Mercado probado",
    body: "El factoring en Chile mueve $8.2B al año y crece 2x. La demanda existe — falta la infraestructura digital para conectarla.",
  },
  {
    icon: "◎",
    title: "Momento regulatorio",
    body: "La Ley Fintec chilena de 2023 abrió el camino para plataformas como Factor. Compliance desde el primer día.",
  },
  {
    icon: "⬡",
    title: "Ventaja tecnológica",
    body: "OCR con Rust para validación instantánea de facturas, arquitectura de microfrontends escalable, y red de conexiones verificadas.",
  },
  {
    icon: "⬟",
    title: "Doble efecto de red",
    body: "Más empresas atraen más ejecutivos. Más ejecutivos hacen mejores ofertas para las empresas. El valor crece con cada nodo.",
  },
];

export default function MarketSection() {
  return (
    <section id="market" className="section-container py-28">
      <div className="text-center mb-20">
        <p
          className="text-xs font-semibold tracking-widest uppercase mb-4"
          style={{ color: "var(--teal)" }}
        >
          Oportunidad de mercado
        </p>
        <h2
          className="text-white mb-6"
          style={{
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            letterSpacing: "-0.03em",
          }}
        >
          Por qué Factor.
          <br />
          <span style={{ color: "var(--teal)" }}>Por qué ahora.</span>
        </h2>
        <p
          className="max-w-xl mx-auto"
          style={{ color: "var(--ink-muted)", lineHeight: 1.75, fontSize: "1.05rem" }}
        >
          Chile es el mercado fintech más maduro de Latam. Factor entra en el
          momento exacto en que regulación, tecnología y necesidad convergen.
        </p>
      </div>

      {/* Market size visual */}
      <div
        className="rounded-3xl p-10 mb-10 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(0,191,165,0.08) 0%, rgba(26,35,126,0.4) 100%)",
          border: "1px solid rgba(0,191,165,0.15)",
        }}
      >
        <div
          aria-hidden
          className="absolute -right-20 -top-20 w-64 h-64 rounded-full blur-3xl opacity-20"
          style={{ background: "var(--teal)" }}
        />
        <div className="relative z-10 grid sm:grid-cols-3 gap-10 text-center">
          {[
            { value: "$8.2B", sub: "Tamaño del mercado", note: "Chile 2025" },
            { value: "2023", sub: "Ley Fintec Chile", note: "Marco regulatorio activo" },
            { value: "47K+", sub: "PYMEs objetivo", note: "Con facturas elegibles" },
          ].map((m) => (
            <div key={m.sub}>
              <div
                className="mb-1"
                style={{ color: "var(--teal)", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.04em", lineHeight: 1 }}
              >
                {m.value}
              </div>
              <div className="text-white font-semibold text-sm mb-1">{m.sub}</div>
              <div className="text-xs" style={{ color: "var(--ink-muted)" }}>{m.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pillars */}
      <div className="grid sm:grid-cols-2 gap-5">
        {pillars.map((p) => (
          <div key={p.title} className="glass rounded-2xl p-7 flex gap-5 items-start">
            <span
              className="text-2xl flex-shrink-0 mt-0.5"
              style={{ color: "var(--teal)" }}
            >
              {p.icon}
            </span>
            <div>
              <h4
                className="text-white mb-2"
                style={{ fontWeight: 700, fontSize: "1rem", letterSpacing: "-0.01em" }}
              >
                {p.title}
              </h4>
              <p style={{ color: "var(--ink-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                {p.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
