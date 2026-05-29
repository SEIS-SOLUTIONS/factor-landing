const steps = [
  {
    number: "01",
    role: "Empresa",
    title: "Sube tu factura",
    description:
      "Carga tu factura emitida. Nuestro motor con OCR la valida automáticamente en segundos.",
    color: "rgba(255,255,255,0.9)",
  },
  {
    number: "02",
    role: "Factor",
    title: "Crea la conexión",
    description:
      "Factor analiza el riesgo, verifica la factura y la publica en la red para ejecutivos interesados.",
    color: "var(--teal)",
  },
  {
    number: "03",
    role: "Ejecutivo",
    title: "Hace la oferta",
    description:
      "El ejecutivo revisa la factura verificada y hace su oferta de financiamiento en la plataforma.",
    color: "rgba(255,255,255,0.9)",
  },
  {
    number: "04",
    role: "Empresa",
    title: "Recibe liquidez",
    description:
      "La empresa acepta la oferta y recibe el capital en su cuenta. Conexión completada.",
    color: "var(--teal)",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="px-6 py-28 max-w-5xl mx-auto">
      <div className="text-center mb-20">
        <p
          className="text-xs font-semibold tracking-widest uppercase mb-4"
          style={{ color: "var(--teal)" }}
        >
          Cómo funciona
        </p>
        <h2
          className="text-white"
          style={{
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            letterSpacing: "-0.03em",
          }}
        >
          Del documento a la liquidez
          <br />
          <span style={{ color: "var(--teal)" }}>en horas, no meses.</span>
        </h2>
      </div>

      {/* Steps timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px"
          style={{
            background:
              "linear-gradient(to bottom, transparent, var(--teal), transparent)",
            opacity: 0.3,
          }}
        />

        <div className="flex flex-col gap-16">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`relative flex items-start gap-8 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Step number bubble */}
              <div
                className="relative z-10 flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center glass"
                style={{
                  border: `2px solid ${step.color === "var(--teal)" ? "var(--teal)" : "rgba(255,255,255,0.15)"}`,
                }}
              >
                <span
                  className="text-sm font-bold"
                  style={{ color: step.color }}
                >
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div
                className={`glass rounded-2xl p-8 flex-1 max-w-md ${
                  i % 2 === 0 ? "md:ml-0" : "md:mr-0"
                }`}
              >
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
                  style={{
                    background:
                      step.role === "Factor"
                        ? "rgba(0,191,165,0.15)"
                        : "rgba(255,255,255,0.05)",
                    color:
                      step.role === "Factor"
                        ? "var(--teal)"
                        : "rgba(255,255,255,0.6)",
                  }}
                >
                  {step.role}
                </span>
                <h3
                  className="text-white mb-3"
                  style={{ fontWeight: 700, fontSize: "1.25rem", letterSpacing: "-0.02em" }}
                >
                  {step.title}
                </h3>
                <p style={{ color: "var(--ink-muted)", lineHeight: 1.7, fontSize: "0.95rem" }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
