/**
 * El ejemplo ilustrativo que recorre todo el sitio: un lote de 4 facturas y la oferta elegida.
 * Un solo lugar para que la home y el servicio muestren siempre los mismos números.
 */
export const EJEMPLO = {
  lote: "$18.400.000",
  facturas: ["$4.600.000", "$5.200.000", "$3.900.000", "$4.700.000"],
  /** Oferta A: lote completo. Es la que la empresa elige. */
  ofertaA: { monto: "$18.216.000", recibes: "99 %" },
  /** Oferta B: parcial, 3 de 4 facturas. */
  ofertaB: { monto: "$13.691.100", recibes: "97,1 %" },
  /** Oferta C: lote completo. */
  ofertaC: { monto: "$17.627.200", recibes: "95,8 %" },
} as const;
