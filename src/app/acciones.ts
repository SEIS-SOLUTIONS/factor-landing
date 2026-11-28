"use server";

import { headers } from "next/headers";
import { permitirIntento } from "@/lib/limite";
import {
  Campo,
  EstadoPreregistro,
  leerPreregistro,
  MENSAJES,
} from "@/lib/preregistro";

const ERROR_GENERAL =
  "No pudimos guardar tu preregistro. Prueba de nuevo en unos minutos.";

/**
 * Corre en el servidor de la landing: el navegador nunca habla con ms-core. Reenvía a `POST /internal/preregistro`
 * por la red interna con el token propio de la landing. Nunca registra los datos de la persona.
 */
export async function preregistrar(
  _previo: EstadoPreregistro,
  fd: FormData,
): Promise<EstadoPreregistro> {
  // Campo trampa: invisible para las personas. Si viene lleno, es un bot; se responde como si nada.
  if (fd.get("sitio_web")) return { estado: "ok" };

  const h = await headers();
  const ip =
    h.get("cf-connecting-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "sin-ip";
  if (!permitirIntento(ip)) {
    return {
      estado: "error",
      mensaje: "Recibimos varios intentos seguidos. Espera unos minutos y vuelve a probar.",
    };
  }

  // Los utm de la campaña vienen en la URL de la página, que el navegador manda como Referer.
  try {
    const q = new URL(h.get("referer") ?? "").searchParams;
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = q.get(k);
      if (v) fd.set(k, v);
    }
  } catch {
    // Sin Referer o inválido: el preregistro sigue sin origen.
  }

  const leido = leerPreregistro(fd);
  if ("campos" in leido) {
    return { estado: "error", mensaje: "Revisa los campos marcados.", campos: leido.campos };
  }

  const base = process.env.MS_CORE_URL;
  const token = process.env.LANDING_SERVICE_TOKEN;
  if (!base || !token) {
    console.error("[preregistro] faltan MS_CORE_URL o LANDING_SERVICE_TOKEN");
    return { estado: "error", mensaje: ERROR_GENERAL };
  }

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/internal/preregistro`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-landing-token": token },
      body: JSON.stringify(leido.datos),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 202) return { estado: "ok" };
    if (res.status === 400) {
      const cuerpo = (await res.json().catch(() => null)) as {
        message?: { campos?: string[] } | string;
        campos?: string[];
      } | null;
      const lista =
        cuerpo?.campos ??
        (typeof cuerpo?.message === "object" ? cuerpo.message.campos : undefined) ??
        [];
      const campos: Partial<Record<Campo, string>> = {};
      for (const c of lista) if (c in MENSAJES) campos[c as Campo] = MENSAJES[c as Campo];
      return { estado: "error", mensaje: "Revisa los campos marcados.", campos };
    }
    console.error(`[preregistro] ms-core respondió ${res.status}`);
  } catch (e) {
    console.error(`[preregistro] sin respuesta de ms-core: ${(e as Error).name}`);
  }
  return { estado: "error", mensaje: ERROR_GENERAL };
}
