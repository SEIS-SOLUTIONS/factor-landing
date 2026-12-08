"use client";

import { useLado } from "@/components/Lado";
import { HOME } from "@/contenido/home";

/** Dos cintas gigantes que corren en sentidos opuestos. Son decoración: lo que dicen ya está en el resto de la página. */
export default function Cintas() {
  const c = HOME[useLado().lado];
  const doble = (texto: string) =>
    [0, 1].map((i) => (
      <span key={i} className="pr-[0.4em]">
        {texto}
      </span>
    ));
  return (
    <div
      aria-hidden
      className="overflow-hidden whitespace-nowrap border-b-2 border-tinta py-[clamp(20px,3vw,40px)] font-grotesk text-[clamp(54px,11vw,150px)] font-bold leading-none tracking-[-0.04em]"
    >
      <div className="e-mq">{doble(c.cinta1)}</div>
      <div className="e-mq e-mqr e-out">{doble(c.cinta2)}</div>
    </div>
  );
}
