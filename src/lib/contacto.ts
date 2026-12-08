/**
 * Formulario "Contáctanos": catálogo y validación de forma. Igual que en el preregistro, la regla autoritativa vive
 * en ms-core (`POST /internal/contacto`); aquí se ayuda a la persona y se evita una llamada inútil.
 */
import { CORREO, MENSAJES, normalizarRut, TELEFONO, texto } from "./preregistro";

export const TIPOS = [
  { valor: "CONSULTA", etiqueta: "Consulta" },
  { valor: "RECLAMO", etiqueta: "Reclamo" },
  { valor: "SUGERENCIA", etiqueta: "Sugerencia" },
] as const;

export type TipoContacto = (typeof TIPOS)[number]["valor"];

export type CampoContacto = "nombre" | "rut" | "correo" | "telefono" | "tipo" | "mensaje";

export const MENSAJE_MINIMO = 10;
export const MENSAJE_MAXIMO = 2000;

export const MENSAJES_CONTACTO: Record<CampoContacto, string> = {
  nombre: MENSAJES.nombre,
  rut: "Revisa el RUT: escríbelo como 12.345.678-5 y verifica el dígito final.",
  correo: MENSAJES.correo,
  telefono: MENSAJES.telefono,
  tipo: "Elige si es una consulta, un reclamo o una sugerencia.",
  mensaje: `Escribe tu mensaje (entre ${MENSAJE_MINIMO} y ${MENSAJE_MAXIMO} caracteres).`,
};

export interface DatosContacto {
  nombre: string;
  rut: string | null;
  correo: string;
  telefono: string | null;
  tipo: TipoContacto;
  mensaje: string;
  /** Desde qué lado del sitio se escribió (`cliente` o `financia`), si se sabe. */
  origen: Record<string, string> | null;
}

export type EstadoContacto =
  | { estado: "inicial" }
  | { estado: "ok" }
  | { estado: "error"; mensaje: string; campos?: Partial<Record<CampoContacto, string>> };

/** Lee y valida la forma del formulario. Devuelve los datos listos para ms-core o los campos con error. */
export function leerContacto(
  fd: FormData,
): { datos: DatosContacto } | { campos: Partial<Record<CampoContacto, string>> } {
  const nombre = texto(fd, "nombre");
  const rutEscrito = texto(fd, "rut");
  const rut = rutEscrito ? normalizarRut(rutEscrito) : null;
  const correo = texto(fd, "correo")?.toLowerCase() ?? null;
  const telefono = texto(fd, "telefono");
  const tipo = TIPOS.find((t) => t.valor === texto(fd, "tipo"))?.valor ?? null;
  const mensaje = texto(fd, "mensaje");
  const lado = texto(fd, "lado");

  const campos: Partial<Record<CampoContacto, string>> = {};
  if (!nombre || nombre.length < 2 || nombre.length > 120) campos.nombre = MENSAJES_CONTACTO.nombre;
  if (rutEscrito && !rut) campos.rut = MENSAJES_CONTACTO.rut;
  if (!correo || correo.length > 254 || !CORREO.test(correo)) campos.correo = MENSAJES_CONTACTO.correo;
  if (telefono && !TELEFONO.test(telefono)) campos.telefono = MENSAJES_CONTACTO.telefono;
  if (!tipo) campos.tipo = MENSAJES_CONTACTO.tipo;
  if (!mensaje || mensaje.length < MENSAJE_MINIMO || mensaje.length > MENSAJE_MAXIMO)
    campos.mensaje = MENSAJES_CONTACTO.mensaje;
  if (Object.keys(campos).length) return { campos };

  return {
    datos: {
      nombre: nombre!,
      rut,
      correo: correo!,
      telefono,
      tipo: tipo!,
      mensaje: mensaje!,
      origen: lado === "cliente" || lado === "financia" ? { lado } : null,
    },
  };
}
