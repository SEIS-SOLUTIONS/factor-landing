import Encabezado from "./Encabezado";
import { MARCA } from "@/config/marca";

type Tarjeta = { titulo: string; texto: string };

function Rejilla({ tarjetas, columnas = 3 }: { tarjetas: Tarjeta[]; columnas?: 2 | 3 }) {
  return (
    <div className={`grid gap-5 ${columnas === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
      {tarjetas.map((t) => (
        <div key={t.titulo} className="glass rounded-2xl p-7">
          <h3 className="text-white mb-2" style={{ fontWeight: 700, fontSize: "1.05rem", letterSpacing: "-0.01em" }}>
            {t.titulo}
          </h3>
          <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem", lineHeight: 1.7 }}>{t.texto}</p>
        </div>
      ))}
    </div>
  );
}

/** "No todo es la tasa": valoración mutua de la atención dentro de la plataforma. */
export function Valoraciones() {
  return (
    <section id="valoraciones" className="section-container py-28 scroll-mt-20">
      <Encabezado
        etiqueta="No todo es la tasa"
        titulo="La atención también cuenta."
        bajada={`Al terminar una negociación, la empresa y la ejecutiva se valoran mutuamente según cómo fue la atención dentro de ${MARCA.nombre}. Así cada uno sabe con quién le conviene trabajar.`}
      />
      <Rejilla
        tarjetas={[
          { titulo: "De ida y vuelta", texto: "La empresa valora a la ejecutiva y la ejecutiva a la empresa, con estrellas y etiquetas simples." },
          { titulo: "Solo quien negoció", texto: "Valoran únicamente las dos partes que conversaron y cerraron el contacto. Nadie más puede opinar." },
          { titulo: "Para elegir mejor", texto: "Si lo prefieres, filtra las ofertas para ver solo las de ejecutivas bien valoradas. La valoración no cambia el orden de las ofertas." },
        ]}
      />
    </section>
  );
}

export function Confianza() {
  return (
    <section id="confianza" className="section-container py-28 scroll-mt-20">
      <Encabezado etiqueta="Confianza" titulo="Tu información," destacado="bajo tu control." />
      <Rejilla
        columnas={2}
        tarjetas={[
          { titulo: "Empresas y financieras verificadas", texto: `Revisamos a cada empresa y financiera que se suma a ${MARCA.nombre}, y solo puedes publicar facturas emitidas por tu propia empresa.` },
          { titulo: "Facturas solo para quienes financian", texto: "Tus facturas las ven solo quienes financian en la plataforma: financieras, sus ejecutivas y brokers. No son públicas." },
          { titulo: "Contacto cuando tú decides", texto: "Ves las ofertas y decides a quién contactar. Hasta entonces, tus datos de contacto no se comparten." },
          { titulo: "Datos protegidos", texto: "Tratamos tus datos personales conforme a la Ley 19.628 sobre protección de la vida privada." },
        ]}
      />
    </section>
  );
}

export function Comunidad() {
  return (
    <section className="section-container py-20">
      <div
        className="rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(0,191,165,0.08) 0%, rgba(26,35,126,0.4) 100%)",
          border: "1px solid rgba(0,191,165,0.15)",
        }}
      >
        <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--teal)" }}>
          Más que un marketplace
        </p>
        <h2 className="text-white mb-4" style={{ fontWeight: 800, fontSize: "clamp(1.6rem, 4vw, 2.4rem)", letterSpacing: "-0.03em" }}>
          Una red de empresas que se conocen.
        </h2>
        <p className="max-w-2xl mx-auto" style={{ color: "var(--ink-muted)", lineHeight: 1.75 }}>
          En la Comunidad de {MARCA.nombre}, empresas, financieras y ejecutivas publican sus novedades y se siguen
          para estar al tanto de lo que hace cada una.
        </p>
      </div>
    </section>
  );
}

const preguntas: { p: string; r: React.ReactNode }[] = [
  {
    p: `¿${MARCA.nombre} es una financiera?`,
    r: `No. ${MARCA.nombre} conecta a empresas con financieras y ejecutivas de factoring. Las ofertas las hacen ellas y la operación se acuerda directamente entre las partes.`,
  },
  {
    p: `¿${MARCA.nombre} recibe o transfiere mi dinero?`,
    r: `No. ${MARCA.nombre} no mueve dinero. El pago de la operación ocurre directamente entre tu empresa y la financiera que elegiste.`,
  },
  {
    p: "¿Quién puede ver mis facturas?",
    r: "Solo quienes financian en la plataforma: financieras, sus ejecutivas y brokers. Tus facturas no son públicas y tus datos de contacto se comparten solo cuando decides conversar.",
  },
  {
    p: "¿Cuánto cuesta?",
    r: "Lo contaremos primero a quienes se preregistren, junto con las condiciones de lanzamiento.",
  },
  {
    p: "¿Cuándo puedo empezar a usarla?",
    r: "Estamos preparando la apertura. Las personas preregistradas reciben novedades y acceso antes que el resto.",
  },
  {
    p: "¿Qué hacen con mis datos del preregistro?",
    r: (
      <>
        Los usamos solo para contactarte sobre {MARCA.nombre}. Puedes pedir que los eliminemos cuando quieras.{" "}
        <a href="/privacidad" className="underline" style={{ color: "var(--teal)" }}>
          Lee cómo los tratamos
        </a>
        .
      </>
    ),
  },
];

export function Preguntas() {
  return (
    <section id="preguntas" className="px-6 py-28 max-w-3xl mx-auto scroll-mt-20">
      <Encabezado etiqueta="Preguntas frecuentes" titulo="Lo que más nos preguntan." />
      <div className="flex flex-col gap-3">
        {preguntas.map((q) => (
          <details key={q.p} className="glass rounded-2xl px-6 py-5 group">
            <summary className="cursor-pointer list-none flex justify-between items-center gap-4 text-white font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)] rounded">
              {q.p}
              <span aria-hidden className="transition-transform group-open:rotate-45" style={{ color: "var(--teal)" }}>
                +
              </span>
            </summary>
            <p className="mt-3" style={{ color: "var(--ink-muted)", lineHeight: 1.7, fontSize: "0.95rem" }}>
              {q.r}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Pie() {
  return (
    <footer
      className="border-t px-6 py-10 text-center flex flex-col gap-3"
      style={{ borderColor: "rgba(255,255,255,0.06)", color: "var(--ink-muted)", fontSize: "0.8rem" }}
    >
      <p>
        <span style={{ color: "var(--teal)", fontWeight: 700 }}>{MARCA.nombre}</span> es una plataforma de{" "}
        {MARCA.razonSocial} · {MARCA.ciudad}
      </p>
      <nav aria-label="Legal" className="flex justify-center gap-5">
        <a href="/privacidad" className="hover:text-white">
          Privacidad
        </a>
        <a href={`mailto:${MARCA.correoContacto}`} className="hover:text-white">
          Contacto
        </a>
      </nav>
      <p>
        © {new Date().getFullYear()} {MARCA.razonSocial}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
