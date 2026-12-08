"use client";

import { useLado } from "@/components/Lado";
import { FACTORING } from "@/contenido/factoring";

export default function Preguntas() {
  const c = FACTORING[useLado().lado];
  return (
    <section id="preguntas" className="mx-auto flex max-w-[800px] scroll-mt-4 flex-col px-6 py-[clamp(56px,9vw,110px)]">
      <h2 className="mb-5 font-grotesk text-[clamp(30px,4vw,48px)] font-bold tracking-[-0.035em]">Preguntas sobre el servicio</h2>
      <div className="flex flex-col border-b-2 border-tinta">
        {c.faq.map((f) => (
          <details key={f.q} className="border-t-2 border-tinta py-5">
            <summary className="cursor-pointer text-lg font-bold">{f.q}</summary>
            <p className="mt-3 leading-relaxed text-gris">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
