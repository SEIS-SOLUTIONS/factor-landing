"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { darDeBaja } from "@/app/acciones";
import { MARCA } from "@/config/marca";
import type { EstadoBaja } from "@/lib/preregistro";

const INICIAL: EstadoBaja = { estado: "inicial" };
const ROJO = "#B3261E";

export default function BajaForm() {
  const [estado, enviar, enviando] = useActionState(darDeBaja, INICIAL);
  const [correo, setCorreo] = useState("");
  const entrada = useRef<HTMLInputElement>(null);
  const aviso = useRef<HTMLParagraphElement>(null);
  const tituloExito = useRef<HTMLHeadingElement>(null);
  const correoMalo = estado.estado === "error" && !!estado.campo;

  // Tras cada respuesta el foco va a la novedad.
  useEffect(() => {
    if (estado.estado === "ok") tituloExito.current?.focus();
    if (estado.estado === "error") (estado.campo ? entrada : aviso).current?.focus();
  }, [estado]);

  if (estado.estado === "ok") {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-[28px] border-2 border-tinta bg-white p-8 shadow-[10px_10px_0_var(--tinta)]">
        <h2 ref={tituloExito} tabIndex={-1} className="font-grotesk text-2xl font-bold outline-none">
          Listo.
        </h2>
        <p className="leading-relaxed text-gris">
          Si ese correo estaba en nuestra lista, ya no te escribiremos. Si además quieres que eliminemos tus datos,
          pídelo a{" "}
          <a href={`mailto:${MARCA.correoContacto}`} className="font-semibold text-verde-texto underline">
            {MARCA.correoContacto}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      // Se envía a mano dentro de una transición: con `action` React reinicia el formulario y se pierde lo escrito.
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        startTransition(() => enviar(datos));
      }}
      noValidate
      className="relative flex flex-col gap-4 rounded-[28px] border-2 border-tinta bg-white p-[clamp(22px,5vw,36px)] shadow-[10px_10px_0_var(--tinta)]"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="bj-correo" className="text-sm font-semibold">
          Correo
        </label>
        <input
          ref={entrada}
          id="bj-correo"
          name="correo"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          aria-invalid={correoMalo}
          aria-describedby={correoMalo ? "bj-aviso" : undefined}
          className="w-full rounded-xl border-2 bg-white px-3.5 py-3 text-tinta outline-offset-2 focus-visible:outline-2 focus-visible:outline-verde"
          style={{ borderColor: correoMalo ? ROJO : "var(--tinta)" }}
        />
      </div>

      {/* Trampa para bots: fuera de la vista y del orden de tabulación. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Sitio web
          <input name="sitio_web" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <p ref={aviso} id="bj-aviso" tabIndex={-1} aria-live="polite" className="text-sm font-medium outline-none" style={{ color: ROJO }}>
        {estado.estado === "error" ? estado.mensaje : null}
      </p>

      <button
        type="submit"
        disabled={enviando}
        className="min-h-12 cursor-pointer rounded-[14px] bg-tinta p-4 font-bold text-white outline-offset-2 focus-visible:outline-2 focus-visible:outline-verde disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "Darme de baja"}
      </button>
    </form>
  );
}
