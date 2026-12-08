"use client";

import Link from "next/link";
import { MARCA } from "@/config/marca";
import { EnlaceLado } from "./Lado";

const logo = MARCA.nombre.toLowerCase();
/** Ancho del dibujo de la palabra gigante: unas 112 unidades por letra a tamaño 200. */
const ANCHO = logo.length * 112;

/** Pie del sitio. `palabraGigante` dibuja el nombre de borde a borde (cierre de la home). */
export default function Pie({ pagina, palabraGigante = false }: { pagina: "home" | "factoring"; palabraGigante?: boolean }) {
  const enHome = pagina === "home";
  const enlace = "text-[#7CF5E0] underline-offset-2 hover:underline";
  return (
    <footer className="bg-tinta text-[#C3C8DC]">
      {palabraGigante && (
        <svg aria-hidden viewBox={`0 0 ${ANCHO} 160`} className="e-rv block h-auto w-full font-grotesk">
          <text x="0" y="150" fontSize="200" fontWeight="700" textLength={ANCHO} lengthAdjust="spacingAndGlyphs" fill="var(--verde)">
            {logo}
          </text>
        </svg>
      )}
      <div className="mx-auto flex max-w-[1160px] flex-wrap justify-between gap-4 px-6 py-7 text-[13px]">
        <span>
          {MARCA.nombre} es una plataforma de {MARCA.razonSocial} · {MARCA.ciudad}
        </span>
        <nav aria-label="Pie" className="flex flex-wrap gap-x-5 gap-y-3">
          <EnlaceLado href={enHome ? "#inicio" : "/"} className={enlace}>
            Inicio
          </EnlaceLado>
          <EnlaceLado href={enHome ? "/factoring" : "#escenas"} className={enlace}>
            Factoring
          </EnlaceLado>
          <a href="#contacto" className={enlace}>
            Contáctanos
          </a>
          <Link href="/privacidad" className={enlace}>
            Privacidad
          </Link>
        </nav>
      </div>
    </footer>
  );
}
