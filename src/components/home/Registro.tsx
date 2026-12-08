"use client";

import { useLado } from "@/components/Lado";
import PreregistroForm from "@/components/PreregistroForm";

/** Preregistro. El formulario parte con el perfil del lado elegido; las anclas `#preregistro-<perfil>` lo afinan. */
export default function Registro() {
  const { lado } = useLado();
  return (
    <section
      id="preregistro"
      className="mx-auto flex max-w-[1160px] scroll-mt-4 flex-wrap items-center gap-[clamp(28px,5vw,56px)] px-6 pb-[clamp(56px,9vw,110px)]"
    >
      <h2 className="e-rv m-0 min-w-0 flex-[1_1_320px] font-grotesk text-[clamp(44px,7vw,96px)] font-bold leading-[0.95] tracking-[-0.045em]">
        <span className="e-up">Entra</span> <span className="e-mk">primero.</span>
      </h2>
      <div className="min-w-0 flex-[1_1_420px]">
        <PreregistroForm perfilInicial={lado === "financia" ? "EJECUTIVA_FINANCIERA" : "EMPRESA"} />
      </div>
    </section>
  );
}
