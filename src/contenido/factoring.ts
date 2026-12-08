import { MARCA } from "@/config/marca";
import type { Lado } from "./lado";

const M = MARCA.nombre;

export interface ContenidoFactoring {
  /** Frase junto al selector de lado. */
  guia: string;
  /** Titular: primera parte y parte resaltada. */
  h1a: string;
  h1b: string;
  sub: string;
  /** Nombres cortos de los cinco pasos (pestañas). */
  pasos: string[];
  /** Título y texto de cada una de las cinco escenas; el dibujo de cada una vive en el componente. */
  escenas: { titulo: string; texto: string }[];
  acuerdo: { parte1: string; parte2: string; estrellas: string };
  cinta: string;
  /** La cinta en una frase, para lectores de pantalla. */
  cintaTexto: string;
  incluye: { t: string; d: string }[];
  faq: { q: string; a: string }[];
  /** Cierre: primera parte, parte resaltada y botón. */
  fin1: string;
  fin2: string;
  boton: string;
  /** Ancla del preregistro en la home a la que lleva el botón del cierre. */
  botonHref: string;
  /** Invitación a mirar el otro lado. */
  otro1: string;
  otro2: string;
}

const CUANTO_CUESTA = {
  q: "¿Cuánto cuesta?",
  a: "Lo contaremos primero a quienes se preregistren, junto con las condiciones de lanzamiento.",
};

export const FACTORING: Record<Lado, ContenidoFactoring> = {
  cliente: {
    guia: "¿Financias facturas? Cambia de lado y mira el servicio como ejecutivo comercial.",
    h1a: "Factoring",
    h1b: "sin vueltas.",
    sub: "De la factura al acuerdo en cinco escenas. Míralo andar o toca cada paso.",
    pasos: ["Publicas", "Recibes ofertas", "Eliges", "Conversas", "Acuerdan"],
    escenas: [
      {
        titulo: "Publicas tus facturas",
        texto: "Subes una factura o un lote completo. Revisamos que el emisor sea tu empresa.",
      },
      {
        titulo: "Muchas financieras te ofertan",
        texto: "Las ofertas llegan solas. Cada una muestra cuánto recibes y qué facturas cubre.",
      },
      {
        titulo: "Eliges la que te conviene",
        texto: "Comparas por el líquido y por la valoración de la atención. Puedes pedir mejoras antes de elegir.",
      },
      {
        titulo: "Conversas con el ejecutivo comercial",
        texto: "Se abre el chat con el ejecutivo comercial de la financiera que elegiste. Las dudas se resuelven ahí, sin llamadas en frío.",
      },
      {
        titulo: "Llegan a acuerdo",
        texto: `Cierran directamente entre tu empresa y la financiera. ${M} no recibe ni transfiere dinero. Después, se valoran mutuamente.`,
      },
    ],
    acuerdo: { parte1: "Tu empresa", parte2: "Financiera que elegiste", estrellas: "Valora la atención" },
    cinta: `${M} no es una financiera · No recibe ni transfiere tu dinero · Tú eliges con quién avanzar ·`,
    cintaTexto: `${M} no es una financiera, no recibe ni transfiere tu dinero, y tú eliges con quién avanzar.`,
    incluye: [
      { t: "Publicación por lotes", d: "Sube varias facturas de una vez y gestiónalas como un solo lote." },
      {
        t: "Comparador de ofertas",
        d: "Líquido y cobertura lado a lado. Puedes combinar dos ofertas para cubrir el lote.",
      },
      { t: "Pedir mejora", d: "Marca tus favoritas y pídeles que mejoren antes de elegir." },
      { t: "Chat con el ejecutivo comercial", d: `Conversa dentro de ${M} con la financiera que elegiste.` },
      { t: "Valoración mutua", d: "Valoras la atención recibida y puedes filtrar ofertas por valoración." },
      { t: "Privacidad", d: "Tus facturas las ven solo quienes financian. No son públicas." },
    ],
    faq: [
      {
        q: "¿Qué facturas puedo publicar?",
        a: "Facturas emitidas a crédito. No se pueden financiar facturas al contado. Deben ser de tu propia empresa: revisamos que el emisor coincida antes de publicarlas.",
      },
      {
        q: "¿Una financiera puede tomar solo parte del lote?",
        a: "Sí. Cada oferta indica qué facturas cubre, y puedes combinar dos ofertas que juntas cubran el lote.",
      },
      {
        q: `¿El acuerdo se firma en ${M}?`,
        a: `El acuerdo lo cierras directamente con la financiera que elegiste. ${M} los conecta y deja la conversación en un solo lugar.`,
      },
      CUANTO_CUESTA,
    ],
    fin1: "Tu próxima factura,",
    fin2: "con varias ofertas.",
    boton: "Preregistrar mi empresa",
    botonHref: "/#preregistro-empresa",
    otro1: "¿Financias facturas?",
    otro2: "Mira el servicio desde tu lado",
  },
  financia: {
    guia: `Así funciona ${M} para ejecutivos comerciales, brokers y financieras.`,
    h1a: "Clientes",
    h1b: "que te eligen.",
    sub: "Del lote publicado al acuerdo en cinco escenas. Míralo andar o toca cada paso.",
    pasos: ["Encuentras", "Evalúas", "Ofertas", "Te eligen", "Acuerdan"],
    escenas: [
      {
        titulo: "Encuentras lotes publicados",
        texto: "Ves los lotes disponibles: cuántas facturas traen y por cuánto. No sales a buscar clientes.",
      },
      {
        titulo: "Evalúas y eliges qué tomar",
        texto: "Abres el lote, revisas las facturas y marcas las que puedes financiar: todas o solo una parte.",
      },
      {
        titulo: "Envías una sola oferta",
        texto: "Cotizas juntas las facturas que elegiste. El cliente ve cuánto recibe y compara tu oferta con las demás.",
      },
      {
        titulo: "Te eligen y se abre el chat",
        texto: "Cuando el cliente elige tu oferta, se abre el chat y se comparten los datos de contacto. Conversas con quien ya te eligió.",
      },
      {
        titulo: "Llegan a acuerdo",
        texto: `Cierran directamente entre tu financiera y la empresa. ${M} no recibe ni transfiere dinero. Después, se valoran mutuamente.`,
      },
    ],
    acuerdo: { parte1: "Tu financiera", parte2: "Empresa que te eligió", estrellas: "Así valoraron tu atención" },
    cinta: `${M} no es una financiera · No recibe ni transfiere dinero · El cierre es entre ustedes ·`,
    cintaTexto: `${M} no es una financiera, no recibe ni transfiere dinero, y el cierre es entre tu financiera y la empresa.`,
    incluye: [
      { t: "Lotes en un solo lugar", d: "Los lotes que publican las empresas, con sus facturas y montos." },
      { t: "Una oferta por varias facturas", d: "Eliges las facturas que puedes financiar y las cotizas juntas." },
      { t: "Mesa de ofertas", d: "Sigue tus ofertas en lista o en tablero, como prefieras." },
      { t: "Chat con el cliente", d: `Conversa dentro de ${M} con la empresa que eligió tu oferta.` },
      { t: "Tu reputación", d: "Cada cliente valora tu atención, y puede filtrar las ofertas por valoración." },
      { t: "Con o sin financiera", d: "Regístrate por tu cuenta como broker o súmate al equipo de tu financiera." },
    ],
    faq: [
      {
        q: "¿Quién puede ofertar?",
        a: `Ejecutivos comerciales de financieras y brokers independientes. ${M} valida a las financieras y a los brokers.`,
      },
      {
        q: "¿Puedo ofertar solo por parte de un lote?",
        a: "Sí. Eliges qué facturas del lote financiar y envías una sola oferta por ellas.",
      },
      {
        q: "¿Cuándo puedo hablar con el cliente?",
        a: "Cuando elige tu oferta. Ahí se abre el chat y se comparten los datos de contacto.",
      },
      CUANTO_CUESTA,
    ],
    fin1: "Tu próximo cliente,",
    fin2: "publica aquí.",
    boton: "Quiero ofertar primero",
    botonHref: "/#preregistro-ejecutiva",
    otro1: "¿Tienes facturas?",
    otro2: "Mira el servicio como empresa",
  },
};
