import { MARCA } from "@/config/marca";
import { EJEMPLO } from "./ejemplo";
import type { Lado } from "./lado";

const M = MARCA.nombre;

export interface Idea {
  n: string;
  /** Primera parte del titular, en blanco. */
  a: string;
  /** Segunda parte, en verde. */
  b: string;
  p: string;
}

export interface Puerta {
  rotulo: string;
  frase: string;
  accion: string;
  /** Ancla del preregistro (`#preregistro-<perfil>`) o `#inicio` cuando la puerta cambia de lado. */
  href: string;
  /** Si viene, la puerta cambia el sitio a ese lado. */
  cambiaA?: Lado;
}

export interface ContenidoHome {
  /** Frase junto al selector de lado. */
  guia: string;
  /** Párrafo al pie del hero. */
  pie: string;
  cta: string;
  /** Ancla del preregistro a la que lleva el botón principal. */
  ctaHref: string;
  /** Botón secundario del hero, hacia el servicio. */
  como: string;
  cinta1: string;
  cinta2: string;
  /** Rótulo del manifiesto y de su enlace en el menú. */
  ceja: string;
  tarjetas: {
    lote: { ceja: string; titulo: string; estado: string; monto: string };
    oferta: { ceja: string; arriba: string; porcentaje: string; monto: string; abajo: string; pastilla: string };
    acuerdo: { parte1: string; parte2: string };
  };
  ideas: Idea[];
  /** Párrafo de la sección del chat. */
  chat: string;
  charla: { titulo: string; mensajes: [string, string, string] };
  puertas: Puerta[];
}

export const HOME: Record<Lado, ContenidoHome> = {
  cliente: {
    guia: `¿Financias facturas? Cambia de lado y mira ${M} como ejecutivo comercial.`,
    pie: "Publicas tus facturas, muchas financieras te hacen ofertas y llegas a acuerdo con la que elijas. Sin vueltas.",
    cta: "Quiero entrar primero",
    ctaHref: "#preregistro-empresa",
    como: "Cómo funciona",
    cinta1: "Publica · Compara · Elige · Conversa · Acuerda ·",
    cinta2: "Sin vueltas · Sin filas · Tú eliges ·",
    ceja: "En qué creemos",
    tarjetas: {
      lote: { ceja: "01 · FACTURAS", titulo: "Lote de 4 facturas", estado: "Publicado", monto: EJEMPLO.lote },
      oferta: {
        ceja: "02 · OFERTA ELEGIDA",
        arriba: "Recibes",
        porcentaje: EJEMPLO.ofertaA.recibes,
        monto: EJEMPLO.ofertaA.monto,
        abajo: "1 de 3 ofertas · lote completo",
        pastilla: "Elegida",
      },
      acuerdo: { parte1: "Tu empresa", parte2: "Financiera que elegiste" },
    },
    ideas: [
      {
        n: "01",
        a: "Una factura merece",
        b: "más de una oferta.",
        p: "Publicas una vez y muchas financieras compiten por financiarte.",
      },
      {
        n: "02",
        a: "Rapidez y buena atención:",
        b: "se notan y se valoran.",
        p: "Que te respondan rápido y te atiendan bien pesa tanto como el precio. Al cerrar, tú y quien te atendió se valoran mutuamente.",
      },
      {
        n: "03",
        a: "Tú decides con quién hablar,",
        b: "y cuándo.",
        p: "Tus datos de contacto se comparten cuando eliges una oferta, no antes.",
      },
      {
        n: "04",
        a: "Tu dinero",
        b: "no pasa por nosotros.",
        p: "El acuerdo y el pago ocurren directamente entre tu empresa y la financiera.",
      },
    ],
    chat: `En ${M} hablas directo con el ejecutivo comercial de la financiera que elegiste, dentro de la plataforma.`,
    charla: {
      titulo: "Chat con el ejecutivo comercial",
      mensajes: [
        "Hola, vi tu lote de 4 facturas. Te envié una oferta por el lote completo.",
        "La vi. ¿Puedes mejorarla un poco?",
        `Sí: ahora recibes ${EJEMPLO.ofertaA.recibes}. ¿Conversamos el cierre?`,
      ],
    },
    puertas: [
      {
        rotulo: "Tengo facturas",
        frase: "Pon a competir a las financieras por tu factura.",
        accion: "Preregistrar mi empresa",
        href: "#preregistro-empresa",
      },
      {
        rotulo: "Financio facturas",
        frase: `¿Eres ejecutivo comercial, broker o financiera? Mira ${M} desde tu lado.`,
        accion: "Cambiar de lado",
        href: "#inicio",
        cambiaA: "financia",
      },
    ],
  },
  financia: {
    guia: `Así se ve ${M} para ejecutivos comerciales, brokers y financieras.`,
    pie: "Las empresas publican sus facturas, tú ofertas por las que te interesan y conversas con quien te elige. Sin llamadas en frío.",
    cta: "Quiero ofertar primero",
    ctaHref: "#preregistro-ejecutiva",
    como: "Cómo funciona para ti",
    cinta1: "Encuentra · Oferta · Conversa · Acuerda · Destaca ·",
    cinta2: "Sin llamadas en frío · Clientes que te eligen · Tu atención cuenta ·",
    ceja: "Qué ganas tú",
    tarjetas: {
      lote: {
        ceja: "01 · LOTE DISPONIBLE",
        titulo: "Lote de 4 facturas",
        estado: "Disponible para ofertar",
        monto: EJEMPLO.lote,
      },
      oferta: {
        ceja: "02 · TU OFERTA",
        arriba: "El cliente recibe",
        porcentaje: EJEMPLO.ofertaA.recibes,
        monto: EJEMPLO.ofertaA.monto,
        abajo: "Lote completo · 4 de 4 facturas",
        pastilla: "Te eligieron",
      },
      acuerdo: { parte1: "Tu financiera", parte2: "Empresa que te eligió" },
    },
    ideas: [
      {
        n: "01",
        a: "Las facturas llegan a ti,",
        b: "no sales a buscarlas.",
        p: "Las empresas publican sus lotes y tú ofertas por los que te interesan, completos o por parte.",
      },
      {
        n: "02",
        a: "Tu rapidez y tu atención",
        b: "son tu mejor carta.",
        p: "Cada cliente valora cómo lo atendiste, y puede filtrar las ofertas por valoración.",
      },
      {
        n: "03",
        a: "Conversas con quien",
        b: "ya te eligió.",
        p: "El chat se abre cuando la empresa elige tu oferta. Sin llamadas en frío.",
      },
      {
        n: "04",
        a: "El cierre",
        b: "es entre ustedes.",
        p: `El acuerdo y el pago ocurren directamente entre tu financiera y la empresa. ${M} no recibe ni transfiere dinero.`,
      },
    ],
    chat: `En ${M} hablas directo con la empresa que eligió tu oferta, dentro de la plataforma.`,
    charla: {
      titulo: "Chat con el cliente",
      mensajes: [
        "Hola, elegí tu oferta por el lote completo.",
        "¡Gracias por elegirnos! Confirmemos los datos y coordinamos el cierre.",
        "Perfecto. Qué rápido respondiste.",
      ],
    },
    puertas: [
      {
        rotulo: "Soy ejecutivo comercial o broker",
        frase: "Regístrate por tu cuenta y oferta con tu nombre.",
        accion: "Preregistrarme",
        href: "#preregistro-broker",
      },
      {
        rotulo: "Represento a una financiera",
        frase: "Suma a tu equipo y oferten como financiera.",
        accion: "Preregistrar mi financiera",
        href: "#preregistro-financiera",
      },
    ],
  },
};
