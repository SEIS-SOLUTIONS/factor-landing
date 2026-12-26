"use server";

import { headers } from "next/headers";
import { MARCA } from "@/config/marca";
import { type CampoContacto, type EstadoContacto, leerContacto, MENSAJES_CONTACTO } from "@/lib/contacto";
import { permitirIntento } from "@/lib/limite";
import {
  Campo,
  type EstadoBaja,
  EstadoPreregistro,
  leerCorreo,
  leerPreregistro,
  MENSAJES,
} from "@/lib/preregistro";

const ERROR_GENERAL =
  "No pudimos guardar tu preregistro. Prueba de nuevo en unos minutos.";

/** Campos con error en un 400 de ms-core: el caso de uso responde `campos` y el ValidationPipe global `errors[].field`. */
function camposDe400(cuerpo: unknown): string[] {
  if (!cuerpo || typeof cuerpo !== "object") return [];
  const c = cuerpo as {
    campos?: unknown;
    message?: { campos?: unknown };
    errors?: unknown;
  };
  const lista = c.campos ?? c.message?.campos;
  if (Array.isArray(lista)) return lista.filter((x): x is string => typeof x === "string");
  if (Array.isArray(c.errors)) {
    return c.errors
      .map((e) => (e && typeof e === "object" ? (e as { field?: unknown }).field : undefined))
      .filter((x): x is string => typeof x === "string");
  }
  return [];
}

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

  // Los errores de forma se resuelven aquí y no cuentan para el límite: equivocarse no debe bloquear a nadie.
  const leido = leerPreregistro(fd);
  if ("campos" in leido) {
    return { estado: "error", mensaje: "Revisa los campos marcados.", campos: leido.campos };
  }

  // Solo la IP que pone Cloudflare: el resto de los encabezados los escribe el cliente. APISIX escucha solo detrás de
  // cloudflared, así que este valor no se puede falsificar en producción. Sin él (en local) todos comparten el cupo.
  const ip = h.get("cf-connecting-ip") ?? "sin-ip";
  if (!permitirIntento(ip)) {
    return {
      estado: "error",
      mensaje: "Recibimos varios intentos seguidos. Espera unos minutos y vuelve a probar.",
    };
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
      const campos: Partial<Record<Campo, string>> = {};
      for (const c of camposDe400(await res.json().catch(() => null))) {
        if (c in MENSAJES) campos[c as Campo] = MENSAJES[c as Campo];
      }
      // Un 400 sin campos conocidos es un desajuste entre la landing y ms-core, no un error de la persona.
      if (Object.keys(campos).length === 0) {
        console.error("[preregistro] ms-core rechazó campos que la landing no conoce");
        return { estado: "error", mensaje: ERROR_GENERAL };
      }
      return { estado: "error", mensaje: "Revisa los campos marcados.", campos };
    }
    console.error(`[preregistro] ms-core respondió ${res.status}`);
  } catch (e) {
    console.error(`[preregistro] sin respuesta de ms-core: ${(e as Error).name}`);
  }
  return { estado: "error", mensaje: ERROR_GENERAL };
}

const ERROR_BAJA = `No pudimos darte de baja. Prueba de nuevo en unos minutos o escríbenos a ${MARCA.correoContacto}.`;

/**
 * Baja del preregistro. Mismo camino que el alta. Responde igual esté o no el correo en la lista, para no revelar
 * quién se preregistró.
 */
export async function darDeBaja(_previo: EstadoBaja, fd: FormData): Promise<EstadoBaja> {
  // Campo trampa: si viene lleno, es un bot; se responde como si nada.
  if (fd.get("sitio_web")) return { estado: "ok" };

  const correo = leerCorreo(fd);
  if (!correo) return { estado: "error", mensaje: MENSAJES.correo, campo: true };

  const ip = (await headers()).get("cf-connecting-ip") ?? "sin-ip";
  // Cupo aparte: haberse preregistrado varias veces no debe impedir salir de la lista.
  if (!permitirIntento(`baja:${ip}`)) {
    return { estado: "error", mensaje: "Recibimos varios intentos seguidos. Espera unos minutos y vuelve a probar." };
  }

  const base = process.env.MS_CORE_URL;
  const token = process.env.LANDING_SERVICE_TOKEN;
  if (!base || !token) {
    console.error("[baja] faltan MS_CORE_URL o LANDING_SERVICE_TOKEN");
    return { estado: "error", mensaje: ERROR_BAJA };
  }

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/internal/preregistro/baja`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-landing-token": token },
      body: JSON.stringify({ correo }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 202) return { estado: "ok" };
    console.error(`[baja] ms-core respondió ${res.status}`);
  } catch (e) {
    console.error(`[baja] sin respuesta de ms-core: ${(e as Error).name}`);
  }
  return { estado: "error", mensaje: ERROR_BAJA };
}

const ERROR_CONTACTO = `No pudimos enviar tu mensaje. Prueba de nuevo en unos minutos o escríbenos a ${MARCA.correoContacto}.`;

/**
 * Formulario "Contáctanos". Mismo camino que el preregistro: el servidor de la landing reenvía a ms-core
 * (`POST /internal/contacto`) con su token. Nunca registra los datos de la persona.
 * El formulario solo se muestra con `CONTACTO_ACTIVO=true`; mientras ms-core no tenga el endpoint, queda apagado.
 */
export async function contactar(_previo: EstadoContacto, fd: FormData): Promise<EstadoContacto> {
  // Campo trampa: si viene lleno, es un bot; se responde como si nada.
  if (fd.get("sitio_web")) return { estado: "ok" };

  // Con el interruptor apagado no se reenvía nada, aunque alguien arme el envío a mano.
  if (process.env.CONTACTO_ACTIVO !== "true") return { estado: "error", mensaje: ERROR_CONTACTO };

  // Los errores de forma se resuelven aquí y no cuentan para el límite.
  const leido = leerContacto(fd);
  if ("campos" in leido) {
    return { estado: "error", mensaje: "Revisa los campos marcados.", campos: leido.campos };
  }

  const h = await headers();
  const ip = h.get("cf-connecting-ip") ?? "sin-ip";
  // Cupo aparte del preregistro: escribir a soporte no debe agotar los intentos del registro, ni al revés.
  if (!permitirIntento(`contacto:${ip}`)) {
    return {
      estado: "error",
      mensaje: "Recibimos varios mensajes seguidos. Espera unos minutos y vuelve a probar.",
    };
  }

  const base = process.env.MS_CORE_URL;
  const token = process.env.LANDING_SERVICE_TOKEN;
  if (!base || !token) {
    console.error("[contacto] faltan MS_CORE_URL o LANDING_SERVICE_TOKEN");
    return { estado: "error", mensaje: ERROR_CONTACTO };
  }

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/internal/contacto`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-landing-token": token },
      body: JSON.stringify(leido.datos),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 202) return { estado: "ok" };
    if (res.status === 400) {
      const campos: Partial<Record<CampoContacto, string>> = {};
      for (const c of camposDe400(await res.json().catch(() => null))) {
        if (c in MENSAJES_CONTACTO) campos[c as CampoContacto] = MENSAJES_CONTACTO[c as CampoContacto];
      }
      if (Object.keys(campos).length === 0) {
        console.error("[contacto] ms-core rechazó campos que la landing no conoce");
        return { estado: "error", mensaje: ERROR_CONTACTO };
      }
      return { estado: "error", mensaje: "Revisa los campos marcados.", campos };
    }
    console.error(`[contacto] ms-core respondió ${res.status}`);
  } catch (e) {
    console.error(`[contacto] sin respuesta de ms-core: ${(e as Error).name}`);
  }
  return { estado: "error", mensaje: ERROR_CONTACTO };
}
