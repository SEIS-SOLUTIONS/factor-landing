import type { Metadata } from "next";
import Link from "next/link";
import BajaForm from "@/components/BajaForm";
import { MARCA } from "@/config/marca";

export const metadata: Metadata = {
  title: `Darse de baja — ${MARCA.nombre}`,
  description: `Deja de recibir comunicaciones del preregistro de ${MARCA.nombre}.`,
  robots: { index: false },
};

export default function Baja() {
  return (
    <main className="min-h-screen w-full bg-white px-6 py-20 text-tinta">
      <div className="mx-auto flex max-w-xl flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Link href="/" className="text-sm font-semibold text-verde-texto underline">
            ← Volver a {MARCA.nombre}
          </Link>
          <h1 className="font-grotesk text-[clamp(2rem,5vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            Darse de <span className="e-mk">baja</span>
          </h1>
          <p className="leading-[1.75] text-gris">
            Escribe el correo con que te preregistraste y dejaremos de contactarte sobre {MARCA.nombre}.
          </p>
        </header>
        <BajaForm />
      </div>
    </main>
  );
}
