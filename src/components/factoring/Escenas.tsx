"use client";

import { useEffect, useReducer, useSyncExternalStore } from "react";
import { useLado } from "@/components/Lado";
import { EJEMPLO } from "@/contenido/ejemplo";
import { FACTORING } from "@/contenido/factoring";
import type { Lado } from "@/contenido/lado";
import { INICIAL, reproductor } from "./reproductor";

const DURACION_MS = 5000;

/** Quien pidió menos movimiento no ve avanzar las escenas solas: las recorre tocando cada paso. */
const QUIETO = "(prefers-reduced-motion: reduce)";
const escucharQuieto = (avisar: () => void) => {
  const mq = window.matchMedia(QUIETO);
  mq.addEventListener("change", avisar);
  return () => mq.removeEventListener("change", avisar);
};
const useQuieto = () =>
  useSyncExternalStore(
    escucharQuieto,
    () => window.matchMedia(QUIETO).matches,
    () => false,
  );

const FILA = "flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-tinta bg-white p-4";
const NOTA = "text-xs text-gris";
const GLOBO = "e-in m-0 max-w-[85%] px-4 py-3 leading-[1.45]";
const GLOBO_IZQ = `${GLOBO} self-start rounded-[18px_18px_18px_4px] border-2 border-tinta bg-white`;
const GLOBO_DER = `${GLOBO} self-end rounded-[18px_18px_4px_18px] bg-tinta text-white`;

const Visto = ({ espera, lado = 22 }: { espera: string; lado?: number }) => (
  <svg className="e-pp flex-none" aria-hidden width={lado} height={lado} viewBox="0 0 24 24" style={{ animationDelay: espera }}>
    <circle cx="12" cy="12" r="12" fill="var(--verde)" />
    <path d="M7 12.5l3.5 3.5 6.5-7.5" fill="none" stroke="var(--tinta)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Escribiendo = ({ propio, espera }: { propio: boolean; espera: string }) => (
  <div
    aria-hidden
    className={`e-in flex gap-1.5 rounded-[18px] px-4 py-3.5 ${propio ? "self-end bg-tinta" : "self-start border-2 border-tinta bg-white"}`}
    style={{ animationDelay: espera }}
  >
    {["0s", ".2s", ".4s"].map((d) => (
      <span key={d} className={`e-tp h-2 w-2 rounded-full ${propio ? "bg-white" : "bg-tinta"}`} style={{ animationDelay: d }} />
    ))}
  </div>
);

function Oferta({
  nombre,
  cubre,
  monto,
  recibes,
  espera,
}: {
  nombre: string;
  cubre: string;
  monto: string;
  recibes: string;
  espera: string;
}) {
  return (
    <div className={`e-sl ${FILA}`} style={{ animationDelay: espera }}>
      <div>
        <strong>{nombre}</strong>
        <div className="text-[13px] text-gris">{cubre}</div>
      </div>
      <div className="text-right">
        <strong className="font-grotesk text-xl">{monto}</strong>
        <div className="text-[13px] font-bold text-verde-texto">Recibes {recibes}</div>
      </div>
    </div>
  );
}

/** El dibujo de cada escena. Las cuatro primeras cambian según el lado; la última (el acuerdo) es común. */
function Dibujo({ lado, paso }: { lado: Lado; paso: number }) {
  const { ofertaA: a, ofertaB: b, ofertaC: c } = EJEMPLO;

  if (paso === 4) {
    const t = FACTORING[lado].acuerdo;
    return (
      <div className="flex justify-center">
        <div className="e-in relative flex w-[min(100%,340px)] -rotate-2 flex-col gap-3 rounded-2xl border-2 border-tinta bg-white p-6">
          <span className="text-[11px] font-bold tracking-[0.12em] text-verde-texto">ACUERDO</span>
          {[t.parte1, t.parte2].map((parte, i) => (
            <div key={parte} className="flex items-center justify-between gap-3 border-t border-[#C9CEDD] pt-2.5">
              <span>{parte}</span>
              <Visto espera={i === 0 ? ".4s" : ".9s"} />
            </div>
          ))}
          <svg aria-hidden viewBox="0 0 100 44" className="mt-1.5 h-auto w-[62%]">
            <path
              className="e-dw"
              d="M4 32 C 14 4, 24 4, 20 26 S 34 42, 40 14 S 52 6, 56 28 S 72 36, 96 16"
              fill="none"
              stroke="var(--tinta)"
              strokeWidth="2.6"
              strokeLinecap="round"
              style={{ animationDelay: "1.1s" }}
            />
          </svg>
          <span className="h-px bg-tinta" />
          <div className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold">
            {t.estrellas}
            {[2.7, 2.85, 3, 3.15, 3.3].map((d) => (
              <svg key={d} className="e-pp" aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="var(--naranjo)" style={{ animationDelay: `${d}s` }}>
                <path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6l-6.3 3.6 1.5-7L2 9.4l7-.8z" />
              </svg>
            ))}
          </div>
          <span
            aria-hidden
            className="e-stp absolute right-3.5 top-3.5 grid h-[84px] w-[84px] place-items-center rounded-full border-4 border-naranjo font-grotesk font-bold tracking-[0.08em] text-[#C2330F]"
            style={{ animationDelay: "2.2s" }}
          >
            LISTO
          </span>
        </div>
      </div>
    );
  }

  if (lado === "cliente") {
    if (paso === 0) {
      const hoja = "e-dr absolute rounded-[14px] border-2 border-tinta bg-white";
      return (
        <div className="relative h-[340px]">
          <div className={`${hoja} left-[6%] top-[34px] h-[210px] w-[46%] -rotate-[7deg]`} style={{ animationDelay: ".1s" }} />
          <div className={`${hoja} left-[22%] top-5 h-[210px] w-[46%] rotate-3`} style={{ animationDelay: ".35s" }} />
          <div className={`${hoja} left-[40%] top-[30px] flex h-[220px] w-1/2 -rotate-2 flex-col gap-2.5 p-3.5 sm:p-[18px]`} style={{ animationDelay: ".6s" }}>
            <span className="text-[11px] font-bold tracking-[0.12em] text-verde-texto">FACTURA</span>
            {["88%", "64%", "76%"].map((ancho) => (
              <span key={ancho} className="h-2 rounded bg-[#D9DDE8]" style={{ width: ancho }} />
            ))}
            <strong className="mt-auto whitespace-nowrap font-grotesk text-[clamp(14px,4.2vw,22px)]">{EJEMPLO.facturas[0]}</strong>
          </div>
          <div className="e-pp absolute bottom-2 left-[4%] rounded-full bg-tinta px-[18px] py-3 text-sm font-bold text-white sm:left-[8%] sm:px-[22px] sm:py-3.5 sm:text-base" style={{ animationDelay: "1.4s" }}>
            Lote publicado · 4 facturas · {EJEMPLO.lote}
          </div>
        </div>
      );
    }
    if (paso === 1) {
      return (
        <div className="flex flex-col gap-3">
          <Oferta nombre="Oferta A · lote completo" cubre="Cubre 4 de 4 facturas" monto={a.monto} recibes={a.recibes} espera=".2s" />
          <Oferta nombre="Oferta B · parcial" cubre="Cubre 3 de 4 facturas" monto={b.monto} recibes={b.recibes} espera=".9s" />
          <Oferta nombre="Oferta C · lote completo" cubre="Cubre 4 de 4 facturas" monto={c.monto} recibes={c.recibes} espera="1.6s" />
          <span className={NOTA}>Ejemplo ilustrativo.</span>
        </div>
      );
    }
    if (paso === 2) {
      const apagada = (nombre: string, cubre: string, monto: string) => (
        <div className={`e-dm ${FILA}`} style={{ animationDelay: ".8s" }}>
          <div>
            <strong>{nombre}</strong>
            <div className="text-[13px] text-gris">{cubre}</div>
          </div>
          <strong className="font-grotesk text-xl">{monto}</strong>
        </div>
      );
      return (
        <div className="flex flex-col gap-3">
          <div className="e-rg flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-tinta bg-verde p-4">
            <div>
              <strong>Oferta A · lote completo</strong>
              <div className="text-[13px]">Cubre 4 de 4 facturas</div>
            </div>
            <div className="flex items-center gap-3">
              <strong className="font-grotesk text-xl">{a.monto}</strong>
              <span className="e-pp rounded-full bg-tinta px-3.5 py-2 text-[13px] font-bold text-white" style={{ animationDelay: ".8s" }}>
                Elegida
              </span>
            </div>
          </div>
          {apagada("Oferta B · parcial", "Cubre 3 de 4 facturas", b.monto)}
          {apagada("Oferta C · lote completo", "Cubre 4 de 4 facturas", c.monto)}
          <span className="e-in text-[13px] font-semibold" style={{ animationDelay: "1.3s" }}>
            Ahora ves quién hizo la oferta y se abre el chat.
          </span>
        </div>
      );
    }
    return (
      <div className="flex flex-col gap-3">
        <p className={GLOBO_IZQ} style={{ animationDelay: ".2s" }}>
          ¡Hola! Gracias por elegir nuestra oferta. ¿Seguimos por aquí?
        </p>
        <p className={GLOBO_DER} style={{ animationDelay: "1.3s" }}>
          Sí. ¿Qué necesitas de mi parte?
        </p>
        <p className={`${GLOBO} self-start rounded-[18px_18px_18px_4px] border-2 border-tinta bg-verde font-semibold`} style={{ animationDelay: "2.4s" }}>
          Confirmemos los datos y coordinamos el cierre.
        </p>
        <Escribiendo propio espera="3.2s" />
        <span className={NOTA}>Conversación de ejemplo.</span>
      </div>
    );
  }

  // Lado de quien financia.
  if (paso === 0) {
    const lote = (nombre: string, cuando: string, monto: string, espera: string, nuevo = false) => (
      <div className={`e-sl ${FILA}`} style={{ animationDelay: espera }}>
        <div>
          <strong>{nombre}</strong>
          <div className="text-[13px] text-gris">{cuando}</div>
        </div>
        <div className="flex items-center gap-3">
          {nuevo && (
            <span className="e-pp rounded-full bg-naranjo px-3 py-1.5 text-xs font-bold text-tinta" style={{ animationDelay: "1.9s" }}>
              Nuevo
            </span>
          )}
          <strong className="font-grotesk text-xl">{monto}</strong>
        </div>
      </div>
    );
    return (
      <div className="flex flex-col gap-3">
        {lote("Lote de 4 facturas", "Publicado hoy", EJEMPLO.lote, ".2s", true)}
        {lote("Lote de 2 facturas", "Publicado ayer", "$6.250.000", ".8s")}
        {lote("Lote de 7 facturas", "Publicado esta semana", "$31.900.000", "1.4s")}
        <span className={NOTA}>Ejemplo ilustrativo.</span>
      </div>
    );
  }
  if (paso === 1) {
    return (
      <div className="flex flex-col gap-3">
        <div className="e-in flex flex-col gap-2.5 rounded-2xl border-2 border-tinta bg-white p-5">
          <span className="text-[11px] font-bold tracking-[0.12em] text-verde-texto">LOTE DE 4 FACTURAS</span>
          {EJEMPLO.facturas.map((monto, i) => (
            <div key={monto} className="flex items-center justify-between gap-3 border-t border-[#C9CEDD] pt-2.5">
              <span>Factura {i + 1}</span>
              <span className="flex items-center gap-3">
                <strong className="font-grotesk">{monto}</strong>
                <Visto espera={`${0.5 + i * 0.4}s`} />
              </span>
            </div>
          ))}
        </div>
        <div className="e-pp self-start rounded-full bg-tinta px-5 py-3 font-bold text-white" style={{ animationDelay: "2.3s" }}>
          4 de 4 seleccionadas · {EJEMPLO.lote}
        </div>
      </div>
    );
  }
  if (paso === 2) {
    return (
      <div className="flex flex-col gap-3">
        <div className="e-in flex flex-col gap-2.5 rounded-2xl border-2 border-tinta bg-white p-6" style={{ animationDelay: ".2s" }}>
          <span className="text-[11px] font-bold tracking-[0.12em] text-verde-texto">TU OFERTA</span>
          <strong>Lote completo · 4 de 4 facturas</strong>
          <strong className="font-grotesk text-[clamp(30px,4vw,44px)] leading-none">{a.monto}</strong>
          <span className="text-sm font-bold text-verde-texto">El cliente recibe {a.recibes}</span>
          <span className="e-pp self-start rounded-full border-2 border-tinta bg-verde px-[18px] py-2.5 font-bold text-tinta" style={{ animationDelay: "1.3s" }}>
            Oferta enviada
          </span>
        </div>
        <span className={NOTA}>Ejemplo ilustrativo.</span>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      <span className="e-pp self-center rounded-full border-2 border-tinta bg-verde px-[18px] py-2.5 font-bold text-tinta" style={{ animationDelay: ".2s" }}>
        Eligieron tu oferta
      </span>
      <p className={GLOBO_IZQ} style={{ animationDelay: "1s" }}>
        Hola, elegí tu oferta por el lote completo.
      </p>
      <p className={GLOBO_DER} style={{ animationDelay: "2.1s" }}>
        ¡Gracias por elegirnos! Confirmemos los datos y coordinamos el cierre.
      </p>
      <Escribiendo propio={false} espera="3.1s" />
      <span className={NOTA}>Conversación de ejemplo.</span>
    </div>
  );
}

/**
 * El servicio contado en cinco escenas. Avanzan solas cada 5 s; tocar un paso lo deja fijo, y se puede pausar y
 * reanudar. Se monta con `key={lado}` desde la página: al cambiar de lado parte de nuevo en la primera.
 */
export default function Escenas() {
  const { lado } = useLado();
  const c = FACTORING[lado];
  const [{ paso, auto }, despachar] = useReducer(reproductor, INICIAL);
  const quieto = useQuieto();
  const corriendo = auto && !quieto;

  useEffect(() => {
    if (!corriendo) return;
    const reloj = window.setTimeout(() => despachar({ tipo: "avanzar" }), DURACION_MS);
    return () => window.clearTimeout(reloj);
  }, [corriendo, paso]);

  const escena = c.escenas[paso];

  return (
    <section id="escenas" className="mx-auto flex max-w-[1160px] scroll-mt-4 flex-col gap-[18px] px-6 pb-[clamp(56px,9vw,110px)]">
      <div role="group" aria-label="Escenas del acuerdo" className="flex gap-2 overflow-x-auto pb-1">
        {c.pasos.map((nombre, i) => {
          const activo = i === paso;
          return (
            <button
              key={nombre}
              type="button"
              aria-pressed={activo}
              onClick={() => despachar({ tipo: "ir", paso: i })}
              className={`relative min-h-[52px] flex-[1_0_auto] cursor-pointer overflow-hidden whitespace-nowrap rounded-[14px] border-2 border-tinta px-[18px] py-3 text-left font-bold ${
                activo ? "bg-tinta text-white" : "bg-white text-tinta"
              }`}
            >
              <span className={`mr-1 ${activo ? "text-[#7CF5E0]" : "text-verde-texto"}`}>0{i + 1}</span> {nombre}
              {activo &&
                (corriendo ? (
                  <span aria-hidden className="e-pg" />
                ) : (
                  <span aria-hidden className="absolute bottom-0 left-0 h-[5px] w-full bg-verde" />
                ))}
            </button>
          );
        })}
      </div>

      <div
        className="e-cd rounded-[32px] border-2 border-tinta bg-papel p-[clamp(20px,4vw,44px)]"
        style={{ "--e-sombra": "var(--verde)" } as React.CSSProperties}
      >
        {/* key: cada escena se monta de nuevo para que su animación parta desde el principio.
            Solo se anuncia a lectores de pantalla cuando la persona eligió el paso; si avanza sola sería ruido cada 5 s. */}
        <div key={paso} aria-live={corriendo ? "off" : "polite"} className="flex min-h-[400px] flex-wrap items-center gap-[clamp(24px,4vw,48px)]">
          <div className="e-in flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
            <h2 className="m-0 font-grotesk text-[clamp(30px,4.2vw,52px)] font-bold leading-none tracking-[-0.035em]">{escena.titulo}</h2>
            <p className="m-0 text-[17px] leading-relaxed text-gris">{escena.texto}</p>
          </div>
          <div className="min-w-0 flex-[1_1_340px]" aria-hidden>
            <Dibujo lado={lado} paso={paso} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {quieto ? null : auto ? (
          <button
            type="button"
            onClick={() => despachar({ tipo: "pausar" })}
            className="min-h-[46px] cursor-pointer rounded-full border-2 border-tinta bg-white px-5 py-2.5 font-bold text-tinta"
          >
            Pausar
          </button>
        ) : (
          <button
            type="button"
            onClick={() => despachar({ tipo: "reproducir" })}
            className="min-h-[46px] cursor-pointer rounded-full border-2 border-tinta bg-verde px-5 py-2.5 font-bold text-tinta"
          >
            Reproducir
          </button>
        )}
        <span className="text-sm text-gris">
          {quieto ? "Toca un paso para ver su escena." : "Avanza solo. Toca un paso para detenerlo ahí."}
        </span>
      </div>
    </section>
  );
}
