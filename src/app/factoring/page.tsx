import type { Metadata } from "next";
import Contacto from "@/components/Contacto";
import { ProveedorLado } from "@/components/Lado";
import Pie from "@/components/Pie";
import Cierre from "@/components/factoring/Cierre";
import Hero from "@/components/factoring/Hero";
import Incluye from "@/components/factoring/Incluye";
import Preguntas from "@/components/factoring/Preguntas";
import Recorrido from "@/components/factoring/Recorrido";
import { MARCA } from "@/config/marca";
import { leerLado } from "@/contenido/lado";

const titulo = `Factoring sin vueltas — ${MARCA.nombre}`;
const descripcion = `Publicas tus facturas, varias financieras te hacen ofertas, eliges, conversas y llegan a acuerdo. Así funciona el factoring en ${MARCA.nombre}, para empresas y para quienes financian.`;

export const metadata: Metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: "/factoring" },
  openGraph: { title: titulo, description: descripcion, url: "/factoring" },
};

/** Página del servicio de factoring. Como la home, tiene dos lados y el inicial viene de `?lado=`. */
export default async function Factoring({
  searchParams,
}: {
  searchParams: Promise<{ [clave: string]: string | string[] | undefined }>;
}) {
  const lado = leerLado((await searchParams).lado);
  return (
    <ProveedorLado inicial={lado}>
      <main className="w-full overflow-x-hidden bg-white text-tinta">
        <Hero />
        <Recorrido />
        <Incluye />
        <Preguntas />
        <Cierre />
        <Contacto formularioActivo={process.env.CONTACTO_ACTIVO === "true"} />
        <Pie pagina="factoring" />
      </main>
    </ProveedorLado>
  );
}
