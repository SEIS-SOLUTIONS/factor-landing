import type { Metadata } from "next";
import Link from "next/link";
import { MARCA } from "@/config/marca";
import { CONSENTIMIENTO_VERSION } from "@/lib/preregistro";

/*
 * BORRADOR PARA REVISIÓN LEGAL (2026-11-28; 2026-12-08 se agrega el formulario de contacto; 2026-12-26, la página de baja): aviso de tratamiento
 * de datos del preregistro y de "Contáctanos".
 * Antes de publicar en www.flowis.cl, el owner debe revisarlo con asesoría legal (Ley 19.628 y su reforma).
 * Si el texto cambia, sube CONSENTIMIENTO_VERSION en src/lib/preregistro.ts: cada preregistro guarda la versión aceptada.
 */

export const metadata: Metadata = {
  title: `Privacidad — ${MARCA.nombre}`,
  description: `Cómo ${MARCA.razonSocial} trata los datos que dejas en el preregistro y en el formulario de contacto de ${MARCA.nombre}.`,
};

const Bloque = ({ titulo, children }: { titulo: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-3">
    <h2 className="font-grotesk text-xl font-bold text-tinta">{titulo}</h2>
    <div className="flex flex-col gap-3 leading-[1.75] text-gris">
      {children}
    </div>
  </section>
);

export default function Privacidad() {
  return (
    <main className="min-h-screen w-full bg-white px-6 py-20 text-tinta">
      <article className="max-w-2xl mx-auto flex flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Link href="/" className="text-sm font-semibold text-verde-texto underline">
            ← Volver a {MARCA.nombre}
          </Link>
          <h1 className="font-grotesk text-[clamp(2rem,5vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            Cómo tratamos tus <span className="e-mk">datos</span>
          </h1>
          <p className="text-xs text-gris">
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
            Tu nombre, correo, perfil (empresa, ejecutivo comercial de una financiera, broker o financiera) y, si los entregas, tu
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

        <Bloque titulo="Si nos escribes por Contáctanos">
          <p>
            Guardamos tu nombre, correo, el tipo de mensaje (consulta, reclamo o sugerencia) y lo que nos escribes; y,
            si los entregas, tu RUT y tu teléfono. Los usamos solo para responderte y dar seguimiento a tu mensaje, y
            los conservamos el tiempo necesario para eso.
          </p>
        </Bloque>

        <Bloque titulo="Tus derechos">
          <p>
            Para dejar de recibir comunicaciones del preregistro, usa la{" "}
            <Link href="/baja" className="font-semibold text-verde-texto underline">
              página de baja
            </Link>
            .
          </p>
          <p>
            Puedes pedir acceder a tus datos, corregirlos o eliminarlos escribiendo a{" "}
            <a href={`mailto:${MARCA.correoContacto}`} className="font-semibold text-verde-texto underline">
              {MARCA.correoContacto}
            </a>
            .
          </p>
        </Bloque>
      </article>
    </main>
  );
}
