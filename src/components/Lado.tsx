"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { conLado, type Lado } from "@/contenido/lado";

interface ValorLado {
  lado: Lado;
  /** Cuántas veces cambió de lado la persona desde que cargó la página (para acortar las animaciones de entrada). */
  cambios: number;
  cambiar: (nuevo: Lado) => void;
}

const Contexto = createContext<ValorLado | null>(null);

/** El lado inicial lo lee la página en el servidor (`?lado=`), así la primera vista ya llega del lado correcto. */
export function ProveedorLado({ inicial, children }: { inicial: Lado; children: React.ReactNode }) {
  const [estado, setEstado] = useState({ lado: inicial, cambios: 0 });

  const cambiar = useCallback((nuevo: Lado) => {
    setEstado((e) => (e.lado === nuevo ? e : { lado: nuevo, cambios: e.cambios + 1 }));
    // La dirección sigue al lado sin recargar: sirve para compartir el enlace y para volver con el mismo lado.
    const url = new URL(window.location.href);
    if (nuevo === "financia") url.searchParams.set("lado", "financia");
    else url.searchParams.delete("lado");
    window.history.replaceState(null, "", url);
  }, []);

  const valor = useMemo(() => ({ ...estado, cambiar }), [estado, cambiar]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useLado(): ValorLado {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useLado se usa dentro de <ProveedorLado>");
  return valor;
}

const OPCIONES: { lado: Lado; texto: string }[] = [
  { lado: "cliente", texto: "Tengo facturas" },
  { lado: "financia", texto: "Financio facturas" },
];

/**
 * Interruptor "Tengo facturas / Financio facturas". Son enlaces reales (`?lado=…`): sin JavaScript recargan la página
 * del otro lado; con JavaScript cambian al instante.
 */
export function SelectorLado({ fondo = "rgba(255,255,255,0.35)" }: { fondo?: string }) {
  const { lado, cambiar } = useLado();
  const ruta = usePathname();
  return (
    <nav
      aria-label="Elige tu lado"
      className="inline-flex gap-1 rounded-full border-2 border-tinta p-1"
      style={{ background: fondo }}
    >
      {OPCIONES.map((o) => {
        const activo = o.lado === lado;
        return (
          <a
            key={o.lado}
            href={conLado(ruta, o.lado)}
            aria-current={activo ? "true" : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              cambiar(o.lado);
            }}
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-bold no-underline sm:px-5 sm:text-[15px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-tinta"
            style={{ background: activo ? "var(--tinta)" : "transparent", color: activo ? "#fff" : "var(--tinta)" }}
          >
            {o.texto}
          </a>
        );
      })}
    </nav>
  );
}

/** Enlace interno que conserva el lado elegido. */
export function EnlaceLado({ href, ...resto }: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { lado } = useLado();
  return <Link href={conLado(href, lado)} {...resto} />;
}
