"use client";

import { useLado } from "@/components/Lado";
import { FACTORING } from "@/contenido/factoring";

/** "Qué incluye el servicio" y, debajo, la cinta con lo que la plataforma no hace. */
export default function Incluye() {
  const c = FACTORING[useLado().lado];
  return (
    <>
      <section id="incluye" className="scroll-mt-4 bg-tinta text-white">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-8 px-6 py-[clamp(56px,9vw,110px)]">
          <h2 className="e-rv m-0 font-grotesk text-[clamp(36px,5.4vw,72px)] font-bold leading-[0.98] tracking-[-0.04em]">
            Qué incluye <span className="text-verde">el servicio.</span>
          </h2>
          <div className="flex flex-wrap gap-5">
            {c.incluye.map((i) => (
              <div key={i.t} className="e-ck flex min-w-0 flex-[1_1_300px] flex-col gap-2 rounded-3xl bg-[#1A1F38] p-7">
                <strong className="font-grotesk text-[22px]">{i.t}</strong>
                <span className="text-[15px] leading-relaxed text-[#C3C8DC]">{i.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        aria-hidden
        className="overflow-hidden whitespace-nowrap bg-verde py-[18px] font-grotesk text-[clamp(22px,4vw,44px)] font-bold tracking-[-0.02em]"
        style={{ "--e-dur": "30s" } as React.CSSProperties}
      >
        <div className="e-mq">
          {[0, 1].map((n) => (
            <span key={n} className="pr-[0.6em]">
              {c.cinta}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">{c.cintaTexto}</p>
    </>
  );
}
