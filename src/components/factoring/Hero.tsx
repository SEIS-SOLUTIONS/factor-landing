"use client";

import Cabecera from "@/components/Cabecera";
import { EnlaceLado, SelectorLado, useLado } from "@/components/Lado";
import { FACTORING } from "@/contenido/factoring";

/** Encabezado y titular del servicio, con el selector de lado. */
export default function Hero() {
  const c = FACTORING[useLado().lado];
  return (
    <div id="arriba">
      <Cabecera pagina="factoring" />
      <section className="mx-auto flex max-w-[1160px] flex-col gap-[18px] px-6 pb-[clamp(32px,5vw,56px)] pt-[clamp(16px,4vw,48px)]">
        <p className="m-0 text-sm text-gris">
          <EnlaceLado href="/" className="font-semibold text-verde-texto underline">
            Inicio
          </EnlaceLado>{" "}
          / Factoring
        </p>
        <div className="flex flex-wrap items-center gap-x-[18px] gap-y-3">
          <SelectorLado fondo="var(--papel)" />
          <span className="e-dk text-sm font-semibold text-gris">{c.guia}</span>
        </div>
        <h1 className="m-0 font-grotesk text-[clamp(50px,10vw,140px)] font-bold leading-[0.92] tracking-[-0.05em]">
          <span className="e-up">{c.h1a}</span> <span className="e-mk e-hl">{c.h1b}</span>
        </h1>
        <p className="m-0 max-w-[600px] text-[19px] leading-[1.55] text-gris">{c.sub}</p>
      </section>
    </div>
  );
}
