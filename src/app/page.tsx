import Contacto from "@/components/Contacto";
import { ProveedorLado } from "@/components/Lado";
import Pie from "@/components/Pie";
import ChatEjemplo from "@/components/home/ChatEjemplo";
import Cintas from "@/components/home/Cintas";
import Hero from "@/components/home/Hero";
import Manifiesto from "@/components/home/Manifiesto";
import Puertas from "@/components/home/Puertas";
import Registro from "@/components/home/Registro";
import { leerLado } from "@/contenido/lado";

/**
 * Home. Tiene dos lados (quien tiene facturas y quien financia): el inicial se lee de `?lado=` en el servidor,
 * así la página llega ya del lado correcto, y el selector lo cambia sin recargar.
 */
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [clave: string]: string | string[] | undefined }>;
}) {
  const lado = leerLado((await searchParams).lado);
  return (
    <ProveedorLado inicial={lado}>
      <main className="w-full overflow-x-hidden bg-white text-tinta">
        <Hero />
        <Cintas />
        <Manifiesto />
        <ChatEjemplo />
        <Puertas />
        <Registro />
        <Contacto formularioActivo={process.env.CONTACTO_ACTIVO === "true"} />
        <Pie pagina="home" palabraGigante />
      </main>
    </ProveedorLado>
  );
}
