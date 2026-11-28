import Encabezado from "./Encabezado";
import { MARCA } from "@/config/marca";

const steps = [
  {
    number: "01",
    role: "Empresa",
    title: "Publicas tus facturas",
    description:
      "Sube una factura o varias a la vez. Antes de publicarlas revisamos que el emisor sea tu empresa.",
    teal: false,
  },
  {
    number: "02",
    role: "Financieras",
    title: "Recibes ofertas",
    description:
      "Financieras y ejecutivas de factoring evalúan tus facturas y te hacen ofertas. Las comparas por lo que realmente recibes.",
    teal: true,
  },
  {
    number: "03",
    role: "Empresa",
    title: "Eliges con quién conversar",
    description:
      "Marcas las ofertas que te gustan y abres el chat con quien prefieras. Tus datos de contacto se comparten solo cuando tú decides.",
    teal: false,
  },
  {
    number: "04",
    role: "Ambos",
    title: "Cierran directamente",
    description: `La operación de factoring se hace directamente con la financiera que elegiste. ${MARCA.nombre} no recibe ni transfiere dinero: es el punto de encuentro.`,
    teal: true,
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="px-6 py-28 max-w-5xl mx-auto scroll-mt-20">
      <Encabezado etiqueta="Cómo funciona" titulo="Publicas, comparas y eliges." destacado="Sin vueltas." />

      <div className="relative">
        <div
          aria-hidden
          className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px"
          style={{ background: "linear-gradient(to bottom, transparent, var(--teal), transparent)", opacity: 0.3 }}
        />
        <ol className="flex flex-col gap-12">
          {steps.map((step, i) => (
            <li
              key={step.number}
              className={`relative flex items-start gap-6 md:gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
            >
              <div
                className="relative z-10 flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center glass"
                style={{ border: `2px solid ${step.teal ? "var(--teal)" : "rgba(255,255,255,0.15)"}` }}
              >
                <span className="text-sm font-bold" style={{ color: step.teal ? "var(--teal)" : "rgba(255,255,255,0.9)" }}>
                  {step.number}
                </span>
              </div>
              <div className="glass rounded-2xl p-7 flex-1 max-w-md">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
                  style={{
                    background: step.teal ? "rgba(0,191,165,0.15)" : "rgba(255,255,255,0.05)",
                    color: step.teal ? "var(--teal)" : "rgba(255,255,255,0.6)",
                  }}
                >
                  {step.role}
                </span>
                <h3 className="text-white mb-3" style={{ fontWeight: 700, fontSize: "1.25rem", letterSpacing: "-0.02em" }}>
                  {step.title}
                </h3>
                <p style={{ color: "var(--ink-muted)", lineHeight: 1.7, fontSize: "0.95rem" }}>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
