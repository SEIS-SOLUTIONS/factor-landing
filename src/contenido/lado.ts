/**
 * El sitio tiene dos lados: quien tiene facturas (`cliente`, por defecto) y quien las financia (`financia`).
 * El lado viaja en la dirección como `?lado=financia`, para que se conserve entre páginas y sirva de enlace directo.
 */
export type Lado = "cliente" | "financia";

export const LADOS: Lado[] = ["cliente", "financia"];

/** Lee `?lado=` tal como lo entrega Next (texto, lista si viene repetido, o nada). Todo lo que no sea `financia` es cliente. */
export function leerLado(valor: string | string[] | undefined): Lado {
  const primero = Array.isArray(valor) ? valor[0] : valor;
  return primero === "financia" ? "financia" : "cliente";
}

/** Agrega el lado a una ruta interna (`/…`). Anclas puras, correos y enlaces externos quedan igual. */
export function conLado(href: string, lado: Lado): string {
  if (lado !== "financia" || !href.startsWith("/") || href.startsWith("//")) return href;
  const corte = href.indexOf("#");
  const ruta = corte === -1 ? href : href.slice(0, corte);
  const ancla = corte === -1 ? "" : href.slice(corte);
  return `${ruta}${ruta.includes("?") ? "&" : "?"}lado=financia${ancla}`;
}
