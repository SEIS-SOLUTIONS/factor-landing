"use client";

import { MARCA } from "@/config/marca";
import { HOME } from "@/contenido/home";
import { EnlaceLado, useLado } from "./Lado";

type Pagina = "home" | "factoring";

interface Item {
  href: string;
  texto: string;
  /** Texto más largo para el menú móvil, donde hay espacio. */
  movil?: string;
  actual?: boolean;
  soloMovil?: boolean;
}

const cerrarMenu = (e: React.MouseEvent<HTMLElement>) => {
  if ((e.target as Element).closest("a")) e.currentTarget.closest("details")?.removeAttribute("open");
};

/** Encabezado del sitio: logo, menú (en móvil se pliega en "Menú") y botón de preregistro. Conserva el lado elegido. */
export default function Cabecera({ pagina, sobreVerde = false }: { pagina: Pagina; sobreVerde?: boolean }) {
  const { lado } = useLado();
  const enHome = pagina === "home";

  const items: Item[] = enHome
    ? [
        { href: "/factoring", texto: "Factoring", movil: "Factoring: cómo funciona" },
        { href: "#manifiesto", texto: HOME[lado].ceja },
        { href: "#quien", texto: "Para quién" },
        { href: "#preregistro", texto: "Preregistro", soloMovil: true },
        { href: "#contacto", texto: "Contáctanos" },
      ]
    : [
        { href: "/", texto: "Inicio" },
        { href: "#escenas", texto: "Factoring", movil: "Factoring: paso a paso", actual: true },
        { href: "#incluye", texto: "Qué incluye" },
        { href: "#preguntas", texto: "Preguntas" },
        { href: "#contacto", texto: "Contáctanos" },
      ];

  const apagado = sobreVerde ? "var(--tinta)" : "var(--gris)";

  return (
    <header
      className={`relative z-20 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-[18px] ${
        sobreVerde ? "e-in" : "mx-auto max-w-[1160px]"
      }`}
    >
      <EnlaceLado
        href={enHome ? "#inicio" : "/"}
        className="font-grotesk text-[26px] font-bold tracking-[-0.03em] text-tinta no-underline"
      >
        {MARCA.nombre.toLowerCase()}
      </EnlaceLado>

      <nav aria-label="Secciones" className="e-dk flex gap-[26px] text-sm font-semibold">
        {items
          .filter((i) => !i.soloMovil)
          .map((i) => (
            <EnlaceLado
              key={i.href}
              href={i.href}
              aria-current={i.actual ? "page" : undefined}
              className="no-underline hover:underline"
              style={{ color: i.actual ? "var(--tinta)" : apagado }}
            >
              {i.texto}
            </EnlaceLado>
          ))}
      </nav>

      <div className="flex items-center gap-2">
        <details className="e-mv e-mn">
          <summary className="flex min-h-11 items-center rounded-full border-2 border-tinta px-4 text-sm font-bold text-tinta">
            Menú
          </summary>
          <nav
            aria-label="Menú"
            onClick={cerrarMenu}
            className="absolute inset-x-4 top-[calc(100%-6px)] z-20 flex flex-col rounded-[20px] border-2 border-tinta bg-white p-2.5 shadow-[6px_6px_0_var(--tinta)]"
          >
            {items.map((i) => (
              <EnlaceLado
                key={i.href}
                href={i.href}
                aria-current={i.actual ? "page" : undefined}
                className="rounded-xl px-3 py-3.5 font-bold text-tinta no-underline"
              >
                {i.movil ?? i.texto}
              </EnlaceLado>
            ))}
          </nav>
        </details>
        <EnlaceLado
          href={enHome ? "#preregistro" : "/#preregistro"}
          className="rounded-full bg-tinta px-[18px] py-3.5 text-sm font-bold text-white no-underline"
        >
          Preregístrate
        </EnlaceLado>
      </div>
    </header>
  );
}
