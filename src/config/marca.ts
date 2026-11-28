/**
 * Marca del sitio en un solo lugar: el nombre puede volver a cambiar (decisión del owner, 2026-11-28).
 * Ningún componente escribe el nombre, la razón social ni el dominio a mano: los leen de aquí.
 */
export const MARCA = {
  nombre: "Flowis",
  razonSocial: "SEIS SpA",
  url: "https://www.flowis.cl",
  ciudad: "Santiago, Chile",
  // Por confirmar con el owner: casilla que recibe consultas y solicitudes sobre datos personales.
  correoContacto: "contacto@flowis.cl",
} as const;
