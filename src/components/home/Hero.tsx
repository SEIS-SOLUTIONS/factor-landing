"use client";

import Cabecera from "@/components/Cabecera";
import Flecha from "@/components/Flecha";
import { EnlaceLado, SelectorLado, useLado } from "@/components/Lado";
import { HOME } from "@/contenido/home";

/** Posición de cada tarjeta del abanico: giro propio, escalón de entrada y desfase del vaivén. */
const ABANICO = [
  { giro: "translateY(1.6em) rotateZ(-14deg) rotateY(22deg)", escalon: "0s", vaiven: "0s" },
  { giro: "translateY(-0.4em) translateZ(40px) rotateZ(-3deg) rotateY(4deg)", escalon: ".2s", vaiven: "-2.1s" },
  { giro: "translateY(-1.2em) rotateZ(11deg) rotateY(-20deg)", escalon: ".4s", vaiven: "-4.2s" },
];

const SOMBRA = "drop-shadow(1.6em 2.4em 1.2em rgba(16,19,34,0.35))";
const CEJA = "text-[0.72em] font-bold tracking-[0.14em]";

function Tarjeta({ i, clara = false, children }: { i: number; clara?: boolean; children: React.ReactNode }) {
  const p = ABANICO[i];
  return (
    <div
      className="mx-[-0.6em] h-[18.9em] w-[14.3em]"
      style={{ fontSize: "clamp(8.4px, 1.19vw, 16.8px)", transform: p.giro }}
    >
      <div className="e-fly h-full" style={{ "--e-i": p.escalon } as React.CSSProperties}>
        <div className="e-bob h-full" style={{ animationDelay: p.vaiven }}>
          <div
            className={`relative flex h-full flex-col gap-[0.7em] p-[1.3em] ${clara ? "bg-white text-tinta" : "bg-tinta text-white"}`}
            style={{ filter: SOMBRA }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Primera pantalla: titular de borde a borde y tres documentos en 3D (facturas, oferta, acuerdo) que caen, flotan y
 * siguen al cursor. Al cambiar de lado las tarjetas vuelven a caer con el contenido del otro lado.
 */
export default function Hero() {
  const { lado, cambios } = useLado();
  const c = HOME[lado];
  const t = c.tarjetas;

  const inclinar = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--e-px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--e-py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const soltar = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--e-px", "0");
    e.currentTarget.style.setProperty("--e-py", "0");
  };

  return (
    <section
      id="inicio"
      onPointerMove={inclinar}
      onPointerLeave={soltar}
      className="relative overflow-hidden bg-verde text-tinta"
      // Tras el primer cambio de lado las tarjetas entran sin la espera que tienen al cargar la página.
      style={cambios > 0 ? ({ "--e-d": "0s" } as React.CSSProperties) : undefined}
    >
      <Cabecera pagina="home" sobreVerde />

      <div className="e-in flex flex-wrap items-center gap-x-[18px] gap-y-3 px-6 pb-4 pt-0.5" style={{ animationDelay: ".15s" }}>
        <SelectorLado />
        <span className="e-dk text-sm font-semibold">{c.guia}</span>
      </div>

      <h1 className="m-0 flex flex-col">
        <svg aria-hidden viewBox="0 0 1200 150" className="e-slam block h-auto w-full font-grotesk" style={{ animationDelay: ".25s" }}>
          <text x="0" y="146" fontSize="200" fontWeight="700" textLength="1200" lengthAdjust="spacingAndGlyphs" fill="var(--tinta)">
            NO TODO ES
          </text>
        </svg>
        <svg aria-hidden viewBox="0 0 890 150" className="e-slam block h-auto w-full font-grotesk" style={{ animationDelay: ".5s" }}>
          <text x="0" y="146" fontSize="200" fontWeight="700" textLength="890" lengthAdjust="spacingAndGlyphs" fill="#fff">
            LA TASA.
          </text>
        </svg>
        <span className="sr-only">No todo es la tasa.</span>
      </h1>

      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="e-in e-dk absolute right-[3vw] h-auto"
        style={{ top: "calc(144px + 31vw)", width: "clamp(96px, 12vw, 164px)", animationDelay: "2.4s" }}
      >
        <circle cx="100" cy="100" r="100" fill="var(--naranjo)" />
        <g className="e-sp">
          <path id="e-aro" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" fill="none" />
          <text fontSize="20" fontWeight="700" fill="var(--tinta)">
            <textPath href="#e-aro" textLength="484" lengthAdjust="spacing">
              REGISTRO ABIERTO · REGISTRO ABIERTO ·{" "}
            </textPath>
          </text>
        </g>
        <path d="M78 100 l16 16 l30 -34" fill="none" stroke="var(--tinta)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div
        aria-hidden
        className="relative pb-[3vw]"
        style={{ perspective: "1200px", perspectiveOrigin: "50% 30%", marginTop: "calc(14px - 5vw)" }}
      >
        {/* key: al cambiar de lado el abanico se monta de nuevo y las tarjetas vuelven a caer. */}
        <div key={lado} className="e-fan flex justify-center">
          <Tarjeta i={0}>
            <span className={`${CEJA} text-[#7CF5E0]`}>{t.lote.ceja}</span>
            <strong className="font-grotesk text-[1.7em] leading-[1.05]">{t.lote.titulo}</strong>
            {["90%", "70%", "82%", "56%"].map((ancho) => (
              <span key={ancho} className="h-[0.45em] bg-[#2A3052]" style={{ width: ancho }} />
            ))}
            <span className="mt-auto text-[0.72em] text-[#A9B2D6]">{t.lote.estado}</span>
            <strong className="whitespace-nowrap font-grotesk text-[1.55em]">{t.lote.monto}</strong>
          </Tarjeta>

          <Tarjeta i={1}>
            <span className={`${CEJA} text-[#7CF5E0]`}>{t.oferta.ceja}</span>
            <span className="text-[0.85em] text-[#A9B2D6]">{t.oferta.arriba}</span>
            <strong className="font-grotesk text-[3.4em] leading-[0.95] text-verde">{t.oferta.porcentaje}</strong>
            <strong className="whitespace-nowrap font-grotesk text-[1.5em]">{t.oferta.monto}</strong>
            <span className="mt-auto text-[0.72em] text-[#A9B2D6]">{t.oferta.abajo}</span>
            <span className="self-start rounded-full bg-verde px-[0.9em] py-[0.5em] text-[0.8em] font-bold text-tinta">
              {t.oferta.pastilla}
            </span>
          </Tarjeta>

          <Tarjeta i={2} clara>
            <span className={`${CEJA} text-verde-texto`}>03 · ACUERDO</span>
            <strong className="font-grotesk text-[1.7em] leading-[1.05]">Acuerdo entre las partes</strong>
            <span className="border-t border-[#C9CEDD] pt-[0.6em] text-[0.85em]">{t.acuerdo.parte1}</span>
            <span className="border-t border-[#C9CEDD] pt-[0.6em] text-[0.85em]">{t.acuerdo.parte2}</span>
            <svg viewBox="0 0 100 44" className="mt-auto h-auto w-[62%]">
              <path
                className="e-sg"
                d="M4 32 C 14 4, 24 4, 20 26 S 34 42, 40 14 S 52 6, 56 28 S 72 36, 96 16"
                fill="none"
                stroke="var(--tinta)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="h-px bg-tinta" />
            <span
              className="e-st absolute bottom-[1.5em] right-[0.7em] grid h-[5.2em] w-[5.2em] place-items-center rounded-full border-[0.28em] border-naranjo font-grotesk text-[0.95em] font-bold tracking-[0.08em] text-[#C2330F]"
            >
              LISTO
            </span>
          </Tarjeta>
        </div>
      </div>

      <div
        className="e-in relative flex flex-wrap items-end justify-between gap-5 px-6 pb-7 pt-2"
        style={{ animationDelay: "2.2s" }}
      >
        <p className="m-0 max-w-[420px] text-[17px] font-medium leading-normal">{c.pie}</p>
        <div className="flex flex-wrap items-center gap-3">
          <EnlaceLado
            href="/factoring"
            className="inline-flex min-h-[54px] items-center rounded-full border-2 border-tinta px-[22px] font-bold text-tinta no-underline"
          >
            {c.como} →
          </EnlaceLado>
          <a
            href={c.ctaHref}
            className="inline-flex min-h-12 items-center gap-3.5 rounded-full bg-tinta py-2.5 pl-6 pr-2.5 font-bold text-white no-underline"
          >
            {c.cta}
            <Flecha />
          </a>
        </div>
      </div>
    </section>
  );
}
