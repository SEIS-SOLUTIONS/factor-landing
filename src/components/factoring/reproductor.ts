/** Estado del reproductor de escenas del servicio: qué escena se ve y si avanza sola. */
export interface EstadoReproductor {
  paso: number;
  auto: boolean;
}

export type AccionReproductor =
  | { tipo: "avanzar" }
  | { tipo: "ir"; paso: number }
  | { tipo: "pausar" }
  | { tipo: "reproducir" };

export const PASOS = 5;
export const INICIAL: EstadoReproductor = { paso: 0, auto: true };

export function reproductor(estado: EstadoReproductor, accion: AccionReproductor): EstadoReproductor {
  switch (accion.tipo) {
    case "avanzar":
      return estado.auto ? { ...estado, paso: (estado.paso + 1) % PASOS } : estado;
    case "ir":
      // Tocar una escena la deja fija: quien la eligió quiere leerla.
      return Number.isInteger(accion.paso) && accion.paso >= 0 && accion.paso < PASOS
        ? { paso: accion.paso, auto: false }
        : estado;
    case "pausar":
      return { ...estado, auto: false };
    case "reproducir":
      return { ...estado, auto: true };
  }
}
