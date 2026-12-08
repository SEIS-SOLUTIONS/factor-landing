"use client";

import { useLado } from "@/components/Lado";
import { HOME } from "@/contenido/home";

/** Dos puertas de entrada según el lado: al preregistro con el perfil ya elegido, o al otro lado del sitio. */
export default function Puertas() {
  const { lado, cambiar } = useLado();
  return (
    <section id="quien" className="mx-auto flex max-w-[1160px] scroll-mt-4 flex-wrap gap-7 px-6 pb-[clamp(56px,9vw,110px)]">
      {HOME[lado].puertas.map((p, i) => (
        <a
          key={p.rotulo}
          href={p.href}
          onClick={p.cambiaA ? () => cambiar(p.cambiaA!) : undefined}
          className={`e-cd flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 rounded-[28px] border-2 border-tinta p-[clamp(24px,5vw,40px)] text-tinta no-underline ${
            i === 0 ? "bg-white" : "bg-verde"
          }`}
        >
          <span className={`text-xs font-bold uppercase tracking-[0.12em] ${i === 0 ? "text-verde-texto" : ""}`}>
            {p.rotulo}
          </span>
          <strong className="font-grotesk text-[clamp(28px,3.6vw,44px)] leading-[1.02] tracking-[-0.03em]">{p.frase}</strong>
          <span className="font-bold">{p.accion} →</span>
        </a>
      ))}
    </section>
  );
}
