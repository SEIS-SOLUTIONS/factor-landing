/**
 * Catálogos y validación de forma del preregistro. La regla autoritativa (RUT, catálogos) vive en ms-core
 * (`POST /internal/preregistro`); aquí solo se ayuda al usuario y se evita una llamada inútil.
 * Los códigos deben coincidir con `src/preregistro/preregistro.ts` de ms-core.
 */

export const CONSENTIMIENTO_VERSION = "preregistro-2026-12";

export type Perfil = "EMPRESA" | "EJECUTIVA_FINANCIERA" | "BROKER" | "FINANCIERA";

export interface OpcionPerfil {
  valor: Perfil;
  /** Sufijo del ancla `#preregistro-<ancla>` que preselecciona el perfil. */
  ancla: string;
  etiqueta: string;
  organizacion: string;
  rut: string;
  volumen: string;
  /** El broker puede no tener empresa: sus campos de organización son opcionales. */
  organizacionOpcional: boolean;
}

export const PERFILES: OpcionPerfil[] = [
  {
    valor: "EMPRESA",
    ancla: "empresa",
    etiqueta: "Tengo facturas",
    organizacion: "Nombre de tu empresa",
    rut: "RUT de la empresa",
    volumen: "¿Cuánto facturas al mes?",
    organizacionOpcional: false,
  },
  {
    valor: "EJECUTIVA_FINANCIERA",
    ancla: "ejecutiva",
    etiqueta: "Trabajo en una financiera",
    organizacion: "Financiera donde trabajas",
    rut: "RUT de la financiera",
    volumen: "¿Cuánto financias al mes?",
    organizacionOpcional: false,
  },
  {
    valor: "BROKER",
    ancla: "broker",
    etiqueta: "Soy broker independiente",
    organizacion: "Tu empresa (si tienes)",
    rut: "RUT (si tienes empresa)",
    volumen: "¿Cuánto financias al mes?",
    organizacionOpcional: true,
  },
  {
    valor: "FINANCIERA",
    ancla: "financiera",
    etiqueta: "Represento a una financiera",
    organizacion: "Nombre de la financiera",
    rut: "RUT de la financiera",
    volumen: "¿Cuánto financia al mes?",
    organizacionOpcional: false,
  },
];

export const perfilPorAncla = (ancla: string): Perfil | null =>
  PERFILES.find((p) => p.ancla === ancla)?.valor ?? null;

export const opcionDe = (perfil: Perfil): OpcionPerfil =>
  PERFILES.find((p) => p.valor === perfil) ?? PERFILES[0];

/** Códigos ISO 3166-2:CL, de norte a sur. */
export const REGIONES: { codigo: string; nombre: string }[] = [
  { codigo: "AP", nombre: "Arica y Parinacota" },
  { codigo: "TA", nombre: "Tarapacá" },
  { codigo: "AN", nombre: "Antofagasta" },
  { codigo: "AT", nombre: "Atacama" },
  { codigo: "CO", nombre: "Coquimbo" },
  { codigo: "VS", nombre: "Valparaíso" },
  { codigo: "RM", nombre: "Metropolitana" },
  { codigo: "LI", nombre: "O'Higgins" },
  { codigo: "ML", nombre: "Maule" },
  { codigo: "NB", nombre: "Ñuble" },
  { codigo: "BI", nombre: "Biobío" },
  { codigo: "AR", nombre: "La Araucanía" },
  { codigo: "LR", nombre: "Los Ríos" },
  { codigo: "LL", nombre: "Los Lagos" },
  { codigo: "AI", nombre: "Aysén" },
  { codigo: "MA", nombre: "Magallanes" },
];

export const VOLUMENES: { codigo: string; nombre: string }[] = [
  { codigo: "HASTA_10M", nombre: "Hasta $10 millones" },
  { codigo: "DE_10M_A_50M", nombre: "Entre $10 y $50 millones" },
  { codigo: "DE_50M_A_200M", nombre: "Entre $50 y $200 millones" },
  { codigo: "MAS_200M", nombre: "Más de $200 millones" },
];

export type Campo =
  | "perfil"
  | "nombre"
  | "correo"
  | "telefono"
  | "organizacion"
  | "rut"
  | "region"
  | "volumen"
  | "consentimiento";

export const MENSAJES: Record<Campo, string> = {
  perfil: "Elige qué te describe mejor.",
  nombre: "Escribe tu nombre (al menos 2 letras).",
  correo: "Revisa el correo: parece incompleto.",
  telefono: "Escribe el teléfono con números, entre 8 y 20 caracteres, por ejemplo +56 9 1234 5678.",
  organizacion: "Escribe el nombre de la organización.",
  rut: "Revisa el RUT: escríbelo como 76.123.456-7 y verifica el dígito final.",
  region: "Elige una región de la lista.",
  volumen: "Elige un rango de la lista.",
  consentimiento: "Necesitamos tu autorización para contactarte.",
};

export interface DatosPreregistro {
  perfil: Perfil;
  nombre: string;
  correo: string;
  telefono: string | null;
  organizacion: string | null;
  rut: string | null;
  region: string | null;
  volumen: string | null;
  consentimiento: true;
  consentimientoVersion: string;
  origen: Record<string, string> | null;
}

export type EstadoPreregistro =
  | { estado: "inicial" }
  | { estado: "ok" }
  | { estado: "error"; mensaje: string; campos?: Partial<Record<Campo, string>> };

/** Estado del formulario de baja. `campo`: el error es del correo escrito, no del envío. */
export type EstadoBaja =
  | { estado: "inicial" }
  | { estado: "ok" }
  | { estado: "error"; mensaje: string; campo?: true };

/** Valor de texto de un campo, recortado; null si falta o viene vacío. La comparte el formulario de contacto. */
export const texto = (fd: FormData, k: string): string | null => {
  const v = fd.get(k);
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t === "" ? null : t;
};

export const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Correo en minúsculas, como lo guarda ms-core, o null si falta o no tiene forma de correo. */
export const leerCorreo = (fd: FormData): string | null => {
  const correo = texto(fd, "correo")?.toLowerCase() ?? null;
  return correo && correo.length <= 254 && CORREO.test(correo) ? correo : null;
};
/** Largo total 8 a 20, igual que ms-core y la columna `telefono`. */
export const TELEFONO = /^(?=.{8,20}$)\+?[\d\s()-]+$/;

/**
 * RUT en formato `cuerpo-DV` (lo que guarda ms-core) o null si no es válido. Acepta puntos y un solo guion antes del
 * dígito verificador; `7635-4771-K` no pasa, igual que en ms-core. Dígito verificador módulo 11.
 */
export function normalizarRut(rut: string): string | null {
  const limpio = rut.replace(/[.\s]/g, "").toUpperCase();
  const m = limpio.match(/^0*(\d{7,8})-?([\dK])$/);
  if (!m) return null;
  const [, cuerpo, dv] = m;
  let suma = 0;
  let factor = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * factor;
    factor = factor === 7 ? 2 : factor + 1;
  }
  const resto = 11 - (suma % 11);
  const esperado = resto === 11 ? "0" : resto === 10 ? "K" : String(resto);
  return esperado === dv && Number(cuerpo) > 0 ? `${cuerpo}-${dv}` : null;
}

/** Lee y valida la forma del formulario. Devuelve los datos listos para ms-core o los campos con error. */
export function leerPreregistro(
  fd: FormData,
): { datos: DatosPreregistro } | { campos: Partial<Record<Campo, string>> } {
  const perfil = texto(fd, "perfil") as Perfil | null;
  const opcion = PERFILES.find((p) => p.valor === perfil);
  const nombre = texto(fd, "nombre");
  const correo = leerCorreo(fd);
  const telefono = texto(fd, "telefono");
  const organizacion = texto(fd, "organizacion");
  const rutEscrito = texto(fd, "rut");
  const rut = rutEscrito ? normalizarRut(rutEscrito) : null;
  const region = texto(fd, "region");
  const volumen = texto(fd, "volumen");

  const campos: Partial<Record<Campo, string>> = {};
  if (!opcion) campos.perfil = MENSAJES.perfil;
  if (!nombre || nombre.length < 2 || nombre.length > 120) campos.nombre = MENSAJES.nombre;
  if (!correo) campos.correo = MENSAJES.correo;
  if (telefono && !TELEFONO.test(telefono)) campos.telefono = MENSAJES.telefono;
  if (opcion && !opcion.organizacionOpcional && !organizacion)
    campos.organizacion = MENSAJES.organizacion;
  if (organizacion && organizacion.length > 160) campos.organizacion = MENSAJES.organizacion;
  if (rutEscrito && !rut) campos.rut = MENSAJES.rut;
  if (region && !REGIONES.some((r) => r.codigo === region)) campos.region = MENSAJES.region;
  if (volumen && !VOLUMENES.some((v) => v.codigo === volumen)) campos.volumen = MENSAJES.volumen;
  if (fd.get("consentimiento") !== "si") campos.consentimiento = MENSAJES.consentimiento;
  if (Object.keys(campos).length) return { campos };

  const origen: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
    const v = texto(fd, k);
    if (v) origen[k] = v.slice(0, 100);
  }

  return {
    datos: {
      perfil: perfil!,
      nombre: nombre!,
      correo: correo!,
      telefono,
      organizacion,
      rut,
      region,
      volumen,
      consentimiento: true,
      consentimientoVersion: CONSENTIMIENTO_VERSION,
      origen: Object.keys(origen).length ? origen : null,
    },
  };
}
