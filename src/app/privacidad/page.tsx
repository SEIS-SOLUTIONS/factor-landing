import type { Metadata } from "next";
import Link from "next/link";
import { MARCA } from "@/config/marca";
import { CONSENTIMIENTO_VERSION } from "@/lib/preregistro";

/*
 * BORRADOR PARA REVISIÓN LEGAL (2026-11-28): aviso de tratamiento de datos del preregistro.
 * Antes de publicar en www.flowis.cl, el owner debe revisarlo con asesoría legal (Ley 19.628 y su reforma).
 * Si el texto cambia, sube CONSENTIMIENTO_VERSION en src/lib/preregistro.ts: cada preregistro guarda la versión aceptada.
 */

export const metadata: Metadata = {
  title: `Privacidad del preregistro — ${MARCA.nombre}`,
  description: `Cómo ${MARCA.razonSocial} trata los datos que dejas en el preregistro de ${MARCA.nombre}.`,
};

const Bloque = ({ titulo, children }: { titulo: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-3">
    <h2 className="text-white" style={{ fontWeight: 700, fontSize: "1.2rem" }}>
      {titulo}
    </h2>
    <div className="flex flex-col gap-3" style={{ color: "var(--ink-muted)", lineHeight: 1.75 }}>
      {children}
    </div>
  </section>
);

export default function Privacidad() {
  return (
    <main className="mesh-bg min-h-screen w-full px-6 py-20">
      <article className="max-w-2xl mx-auto flex flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Link href="/" className="text-sm" style={{ color: "var(--teal)" }}>
            ← Volver a {MARCA.nombre}
          </Link>
          <h1 className="text-white" style={{ fontWeight: 800, fontSize: "clamp(2rem, 5vw, 2.75rem)", letterSpacing: "-0.03em" }}>
            Cómo tratamos tus datos del preregistro
          </h1>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
            Versión {CONSENTIMIENTO_VERSION}
          </p>
        </header>

        <Bloque titulo="Quién es responsable">
          <p>
            {MARCA.razonSocial}, con domicilio en {MARCA.ciudad}, es responsable de los datos que dejas en el
            preregistro de {MARCA.nombre}.
          </p>
        </Bloque>

        <Bloque titulo="Qué datos guardamos">
          <p>
            Tu nombre, correo, perfil (empresa, ejecutiva de financiera, broker o financiera) y, si los entregas, tu
            teléfono, el nombre y RUT de tu organización, tu región y un rango aproximado de volumen mensual. También
            guardamos la fecha en que aceptaste este aviso y, si llegaste desde una campaña, su origen.
          </p>
        </Bloque>

        <Bloque titulo="Para qué los usamos">
          <p>
            Para contactarte con novedades de {MARCA.nombre}, avisarte cuando abramos y preparar tu acceso. Usamos la
            región y el volumen solo para entender qué tipo de empresas y financieras están interesadas.
          </p>
          <p>No vendemos tus datos ni los cedemos a terceros para sus propios fines.</p>
        </Bloque>

        <Bloque titulo="Por qué podemos usarlos">
          <p>Porque nos das tu autorización al marcar la casilla del formulario. Puedes retirarla cuando quieras.</p>
        </Bloque>

        <Bloque titulo="Cuánto tiempo los guardamos">
          <p>
            Mientras dure el preregistro y la apertura de la plataforma, o hasta que nos pidas eliminarlos, lo que
            ocurra primero.
          </p>
        </Bloque>

        <Bloque titulo="Tus derechos">
          <p>
            Puedes pedir acceder a tus datos, corregirlos, eliminarlos o dejar de recibir comunicaciones escribiendo a{" "}
            <a href={`mailto:${MARCA.correoContacto}`} className="underline" style={{ color: "var(--teal)" }}>
              {MARCA.correoContacto}
            </a>
            .
          </p>
        </Bloque>
      </article>
    </main>
  );
}
