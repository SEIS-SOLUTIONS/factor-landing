import "server-only";

/**
 * Límite de intentos por IP, en memoria del contenedor (la landing corre en una sola réplica).
 * Frena el abuso del formulario; no es una barrera fuerte: si se escala a varias réplicas, moverlo a APISIX o Redis.
 */
const VENTANA_MS = 10 * 60 * 1000;
const MAXIMO = 5;
const intentos = new Map<string, number[]>();

export function permitirIntento(clave: string, ahora = Date.now()): boolean {
  const recientes = (intentos.get(clave) ?? []).filter((t) => ahora - t < VENTANA_MS);
  if (recientes.length >= MAXIMO) {
    intentos.set(clave, recientes);
    return false;
  }
  recientes.push(ahora);
  intentos.set(clave, recientes);
  // Poda ocasional para que el mapa no crezca sin fin.
  if (intentos.size > 5000) {
    for (const [k, ts] of intentos) {
      if (ts.every((t) => ahora - t >= VENTANA_MS)) intentos.delete(k);
    }
  }
  return true;
}
