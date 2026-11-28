import Encabezado from "./Encabezado";

const audiences = [
  {
    id: "empresas",
    tag: "Para empresas",
    headline: "Más ofertas por\nla misma factura.",
    body: "Publica una factura o un lote completo y deja que las financieras compitan por financiarte. Tú decides con quién conversar y a tu ritmo.",
    features: [
      "Ofertas de varias financieras y ejecutivas",
      "Compara por el líquido que recibes",
      "Pide a tus favoritas que mejoren su oferta",
      "Tus datos se comparten solo cuando decides",
    ],
    cta: "Preregistrar mi empresa",
    href: "#preregistro-empresa",
    teal: false,
  },
  {
    id: "financieras",
    tag: "Para financieras y ejecutivas",
    headline: "Empresas que buscan\nfinanciamiento, en un lugar.",
    body: "Trabajes en una financiera o como broker independiente, accede a facturas de empresas que buscan financiamiento, cotiza y conversa con el cliente sin salir de la plataforma.",
    features: [
      "Facturas con el emisor verificado",
      "Cotiza un lote completo en una sola oferta",
      "Gestiona tus ofertas en lista o en tablero",
      "Tu buena atención construye tu reputación",
    ],
    cta: "Preregistrarme",
    href: "#preregistro-ejecutiva",
    teal: true,
  },
];

export default function AudienceCards() {
  return (
    <section className="section-container py-28">
      <Encabezado etiqueta="La red" titulo="Dos lados del factoring." destacado="Un solo punto de encuentro." />

      <div className="grid md:grid-cols-2 gap-6">
        {audiences.map((a) => (
          <article
            key={a.id}
            id={a.id}
            className="rounded-3xl p-8 sm:p-10 flex flex-col gap-6 scroll-mt-24"
            style={{
              background: a.teal ? "rgba(0,191,165,0.04)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${a.teal ? "rgba(0,191,165,0.2)" : "rgba(255,255,255,0.08)"}`,
            }}
          >
            <span
              className="inline-block self-start px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
              style={{
                background: a.teal ? "rgba(0,191,165,0.15)" : "rgba(255,255,255,0.07)",
                color: a.teal ? "var(--teal)" : "rgba(255,255,255,0.9)",
              }}
            >
              {a.tag}
            </span>
            <h3
              className="text-white"
              style={{ fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "-0.03em", lineHeight: 1.15, whiteSpace: "pre-line" }}
            >
              {a.headline}
            </h3>
            <p style={{ color: "var(--ink-muted)", lineHeight: 1.75, fontSize: "0.95rem" }}>{a.body}</p>
            <ul className="flex flex-col gap-2">
              {a.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                  <span
                    aria-hidden
                    className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold"
                    style={{
                      background: a.teal ? "rgba(0,191,165,0.2)" : "rgba(255,255,255,0.1)",
                      color: a.teal ? "var(--teal)" : "#fff",
                    }}
                  >
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={a.href}
              className={`self-start mt-auto px-6 py-3 rounded-full text-sm font-bold inline-block ${a.teal ? "btn-teal" : "btn-ghost"}`}
            >
              {a.cta} →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
