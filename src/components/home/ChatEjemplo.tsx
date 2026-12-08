"use client";

import Flecha from "@/components/Flecha";
import { EnlaceLado, useLado } from "@/components/Lado";
import { HOME } from "@/contenido/home";

const GLOBO = "e-bb m-0 max-w-[85%] px-4 py-3 leading-[1.45]";

/** "Un acuerdo se conversa": una conversación de ejemplo vista desde el lado elegido, y el paso al servicio. */
export default function ChatEjemplo() {
  const { lado } = useLado();
  const c = HOME[lado];
  const [uno, dos, tres] = c.charla.mensajes;
  return (
    <section className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-[clamp(32px,6vw,64px)] px-6 py-[clamp(56px,9vw,110px)]">
      <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5">
        <h2 className="e-rv m-0 font-grotesk text-[clamp(36px,5.4vw,72px)] font-bold leading-[0.98] tracking-[-0.04em]">
          Un acuerdo se conversa, no se tramita.
        </h2>
        <p className="m-0 max-w-[480px] text-lg leading-relaxed text-gris">{c.chat}</p>
        <EnlaceLado
          href="/factoring"
          className="inline-flex min-h-12 items-center gap-3.5 self-start rounded-full bg-tinta py-2.5 pl-6 pr-2.5 font-bold text-white no-underline"
        >
          Mira un acuerdo paso a paso
          <Flecha />
        </EnlaceLado>
      </div>
      {/* key: la conversación parte de nuevo al cambiar de lado. */}
      <div
        key={lado}
        className="e-cd flex min-w-0 flex-[1_1_360px] flex-col gap-3 rounded-[28px] border-2 border-tinta bg-papel p-[clamp(18px,4vw,28px)]"
      >
        <div className="flex items-center justify-between gap-3 text-[13px] font-bold">
          <span>{c.charla.titulo}</span>
          <span className="font-medium text-gris">Conversación de ejemplo</span>
        </div>
        <p className={`${GLOBO} self-start rounded-[18px_18px_18px_4px] border-2 border-tinta bg-white`}>{uno}</p>
        <p className={`${GLOBO} self-end rounded-[18px_18px_4px_18px] bg-tinta text-white`} style={{ animationDelay: "1.6s" }}>
          {dos}
        </p>
        <p
          className={`${GLOBO} self-start rounded-[18px_18px_18px_4px] border-2 border-tinta bg-verde font-semibold`}
          style={{ animationDelay: "3.2s" }}
        >
          {tres}
        </p>
      </div>
    </section>
  );
}
