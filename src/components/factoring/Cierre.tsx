"use client";

import Flecha from "@/components/Flecha";
import { EnlaceLado, useLado } from "@/components/Lado";
import { FACTORING } from "@/contenido/factoring";

/** Cierre del servicio: el botón lleva al preregistro de la home con el perfil del lado; debajo, la puerta al otro lado. */
export default function Cierre() {
  const { lado, cambiar } = useLado();
  const c = FACTORING[lado];
  return (
    <section className="mx-auto flex max-w-[1160px] flex-col items-start gap-6 px-6 pb-[clamp(56px,9vw,110px)]">
      <h2 className="e-rv m-0 font-grotesk text-[clamp(40px,7vw,100px)] font-bold leading-[0.95] tracking-[-0.045em]">
        <span className="e-up">{c.fin1}</span> <span className="e-mk">{c.fin2}</span>
      </h2>
      <EnlaceLado
        href={c.botonHref}
        className="inline-flex min-h-[52px] items-center gap-3.5 rounded-full bg-tinta py-3 pl-7 pr-3 text-lg font-bold text-white no-underline"
      >
        {c.boton}
        <Flecha lado={38} />
      </EnlaceLado>
      <p className="m-0 text-gris">
        {c.otro1}{" "}
        <a
          href="#arriba"
          onClick={() => cambiar(lado === "financia" ? "cliente" : "financia")}
          className="font-semibold text-verde-texto underline"
        >
          {c.otro2}
        </a>
        .
      </p>
    </section>
  );
}
