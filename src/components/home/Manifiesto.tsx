"use client";

import { useLado } from "@/components/Lado";
import { HOME } from "@/contenido/home";

/** Las cuatro ideas de cada lado, sobre negro, con números gigantes en contorno. */
export default function Manifiesto() {
  const c = HOME[useLado().lado];
  return (
    <section id="manifiesto" className="scroll-mt-4 bg-tinta text-white">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-[clamp(40px,7vw,80px)] px-6 py-[clamp(56px,9vw,110px)]">
        <p className="m-0 text-[13px] font-bold uppercase tracking-[0.14em] text-[#7CF5E0]">{c.ceja}</p>
        {c.ideas.map((i) => (
          <div key={i.n} className="e-rv flex flex-wrap items-start gap-x-10 gap-y-3">
            <span
              aria-hidden
              className="flex-none font-grotesk text-[clamp(64px,11vw,150px)] font-bold leading-[0.85] text-transparent"
              style={{ WebkitTextStroke: "2px var(--verde)" }}
            >
              {i.n}
            </span>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
              <h2 className="m-0 font-grotesk text-[clamp(30px,4.6vw,60px)] font-bold leading-[1.02] tracking-[-0.035em]">
                {i.a} <span className="text-verde">{i.b}</span>
              </h2>
              <p className="m-0 max-w-[560px] text-[17px] leading-[1.65] text-[#C3C8DC]">{i.p}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
