"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { contactar } from "@/app/acciones";
import { MARCA } from "@/config/marca";
import { type CampoContacto, type EstadoContacto, MENSAJE_MAXIMO, TIPOS } from "@/lib/contacto";
import { useLado } from "./Lado";

const INICIAL: EstadoContacto = { estado: "inicial" };

type Valores = Record<"nombre" | "rut" | "correo" | "telefono" | "mensaje", string>;
const VACIO: Valores = { nombre: "", rut: "", correo: "", telefono: "", mensaje: "" };

const CAMPO = "w-full rounded-xl border-2 bg-white px-3.5 py-3 text-tinta outline-offset-2 focus-visible:outline-2 focus-visible:outline-verde";
const ROJO = "#B3261E";

function Formulario() {
  const { lado } = useLado();
  const [estado, enviar, enviando] = useActionState(contactar, INICIAL);
  const [valores, setValores] = useState<Valores>(VACIO);
  const [tipo, setTipo] = useState("");
  const formulario = useRef<HTMLFormElement>(null);
  const tituloExito = useRef<HTMLHeadingElement>(null);

  // Tras cada respuesta el foco va a la novedad: el título del éxito o el primer campo con error.
  useEffect(() => {
    if (estado.estado === "ok") tituloExito.current?.focus();
    if (estado.estado === "error") {
      const marcado = formulario.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      // El grupo de opciones no recibe foco: se enfoca su primera opción.
      const destino =
        (marcado?.matches('[role="radiogroup"]') ? marcado.querySelector<HTMLElement>("input") : marcado) ??
        formulario.current?.querySelector<HTMLElement>("#ct-aviso");
      destino?.focus({ preventScroll: true });
      destino?.scrollIntoView({ block: "center" });
    }
  }, [estado]);

  if (estado.estado === "ok") {
    return (
      <div role="status" className="flex min-w-0 flex-[1_1_380px] flex-col gap-3 rounded-[28px] border-2 border-tinta bg-white p-8 shadow-[10px_10px_0_var(--tinta)]">
        <h3 ref={tituloExito} tabIndex={-1} className="font-grotesk text-2xl font-bold outline-none">
          Recibimos tu mensaje.
        </h3>
        <p className="leading-relaxed text-gris">Te responderemos al correo que nos dejaste.</p>
      </div>
    );
  }

  const campos = estado.estado === "error" ? (estado.campos ?? {}) : {};
  const error = (c: CampoContacto) => campos[c];
  const cambiar = (k: keyof Valores) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValores((v) => ({ ...v, [k]: e.target.value }));

  const nota = (c: CampoContacto) =>
    error(c) && (
      <p id={`ct-${c}-error`} className="text-xs font-medium" style={{ color: ROJO }}>
        {error(c)}
      </p>
    );

  const entrada = (
    k: keyof Valores & CampoContacto,
    etiqueta: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    opcional = false,
  ) => (
    <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-1.5">
      <label htmlFor={`ct-${k}`} className="text-sm font-semibold">
        {etiqueta}
        {opcional && <span className="font-normal text-gris"> (opcional)</span>}
      </label>
      <input
        id={`ct-${k}`}
        name={k}
        value={valores[k]}
        onChange={cambiar(k)}
        aria-invalid={!!error(k)}
        aria-describedby={error(k) ? `ct-${k}-error` : undefined}
        className={CAMPO}
        style={{ borderColor: error(k) ? ROJO : "var(--tinta)" }}
        {...props}
      />
      {nota(k)}
    </div>
  );

  return (
    <form
      // Se envía a mano dentro de una transición: con `action` React reinicia el formulario y se pierde lo escrito.
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        startTransition(() => enviar(datos));
      }}
      ref={formulario}
      noValidate
      className="relative flex min-w-0 flex-[1_1_380px] flex-col gap-4 rounded-[28px] border-2 border-tinta bg-white p-[clamp(22px,5vw,36px)] shadow-[10px_10px_0_var(--tinta)]"
    >
      <h3 className="font-grotesk text-2xl font-bold tracking-tight">Escríbenos</h3>
      <div className="flex flex-wrap gap-3.5">
        {entrada("nombre", "Nombre", { autoComplete: "name", required: true, maxLength: 120 })}
        {entrada("rut", "RUT", { placeholder: "12.345.678-5", maxLength: 14 }, true)}
      </div>
      <div className="flex flex-wrap gap-3.5">
        {entrada("correo", "Correo", { type: "email", autoComplete: "email", required: true, maxLength: 254 })}
        {entrada("telefono", "Teléfono", { type: "tel", autoComplete: "tel", placeholder: "+56 9 1234 5678", maxLength: 20 }, true)}
      </div>

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend id="ct-tipo-titulo" className="mb-2 p-0 text-sm font-semibold">
          Tipo de consulta
        </legend>
        <div
          role="radiogroup"
          aria-labelledby="ct-tipo-titulo"
          aria-required="true"
          aria-invalid={!!error("tipo")}
          aria-describedby={error("tipo") ? "ct-tipo-error" : undefined}
          className="flex flex-wrap gap-2.5"
        >
          {TIPOS.map((t) => (
            <label key={t.valor} className="e-tq">
              <input
                type="radio"
                name="tipo"
                value={t.valor}
                checked={tipo === t.valor}
                onChange={() => setTipo(t.valor)}
              />
              <span>{t.etiqueta}</span>
            </label>
          ))}
        </div>
        <div className="mt-1.5">{nota("tipo")}</div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="ct-mensaje" className="text-sm font-semibold">
          Mensaje
        </label>
        <textarea
          id="ct-mensaje"
          name="mensaje"
          rows={4}
          value={valores.mensaje}
          onChange={cambiar("mensaje")}
          maxLength={MENSAJE_MAXIMO}
          required
          aria-invalid={!!error("mensaje")}
          aria-describedby={error("mensaje") ? "ct-mensaje-error" : undefined}
          className={`${CAMPO} resize-y`}
          style={{ borderColor: error("mensaje") ? ROJO : "var(--tinta)" }}
        />
        {nota("mensaje")}
      </div>

      <input type="hidden" name="lado" value={lado} />
      {/* Trampa para bots: fuera de la vista y del orden de tabulación. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Sitio web
          <input name="sitio_web" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div id="ct-aviso" tabIndex={-1} aria-live="polite" className="text-sm font-medium outline-none" style={{ color: ROJO }}>
        {estado.estado === "error" ? estado.mensaje : null}
      </div>

      <button
        type="submit"
        disabled={enviando}
        className="min-h-12 cursor-pointer rounded-[14px] bg-tinta p-4 font-bold text-white disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "Enviar"}
      </button>
      <p className="text-xs text-gris">
        Usamos estos datos para responder tu mensaje.{" "}
        <a href="/privacidad" target="_blank" rel="noopener" className="font-semibold text-verde-texto underline">
          Cómo tratamos tus datos (se abre en otra pestaña)
        </a>
      </p>
    </form>
  );
}

const Tarjeta = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-4 rounded-3xl border-2 border-dashed border-tinta bg-white p-[22px]">{children}</div>
);

const WhatsApp = () => (
  <Tarjeta>
    <svg aria-hidden width="44" height="44" viewBox="0 0 44 44" className="flex-none">
      <circle cx="22" cy="22" r="22" fill="var(--verde)" />
      <path d="M12 31 L14 25 A10 10 0 1 1 18 29 Z" fill="none" stroke="var(--tinta)" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
    <div className="flex flex-wrap items-center gap-2.5">
      <strong className="font-grotesk text-[22px]">WhatsApp</strong>
      <span className="rounded-full bg-naranjo px-2.5 py-1 text-xs font-bold text-tinta">Próximamente</span>
    </div>
  </Tarjeta>
);

/**
 * Sección "Contáctanos". Con `formularioActivo` muestra el formulario; sin él (mientras ms-core no reciba los
 * mensajes) deja el correo de contacto, para no ofrecer un formulario que no puede guardar nada.
 */
export default function Contacto({ formularioActivo }: { formularioActivo: boolean }) {
  const correo = (
    <a href={`mailto:${MARCA.correoContacto}`} className="font-semibold text-verde-texto underline">
      {MARCA.correoContacto}
    </a>
  );
  return (
    <section id="contacto" className="scroll-mt-4 border-t-2 border-tinta bg-papel">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-start gap-[clamp(28px,5vw,56px)] px-6 py-[clamp(56px,9vw,110px)]">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-5">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-verde-texto">Soporte</p>
          <h2 className="e-rv font-grotesk text-[clamp(44px,7vw,96px)] font-bold leading-[0.95] tracking-[-0.045em]">
            <span className="e-mk">Contáctanos.</span>
          </h2>
          <p className="max-w-[460px] text-lg leading-relaxed text-gris">
            ¿Tienes una consulta, un reclamo o una sugerencia?{" "}
            {formularioActivo
              ? "Escríbenos por el formulario o, muy pronto, por WhatsApp."
              : "Escríbenos a nuestro correo. Muy pronto también por WhatsApp."}
          </p>
          {formularioActivo && (
            <>
              <WhatsApp />
              <p className="text-[15px] text-gris">También puedes escribir a {correo}.</p>
            </>
          )}
        </div>
        {formularioActivo ? (
          <Formulario />
        ) : (
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
            <Tarjeta>
              <svg aria-hidden width="44" height="44" viewBox="0 0 44 44" className="flex-none">
                <circle cx="22" cy="22" r="22" fill="var(--tinta)" />
                <path d="M12 16 h20 v13 h-20 z M12 16 l10 8 l10 -8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
              </svg>
              <div className="flex min-w-0 flex-col gap-1">
                <strong className="font-grotesk text-[22px]">Correo</strong>
                <span className="break-all">{correo}</span>
              </div>
            </Tarjeta>
            <WhatsApp />
          </div>
        )}
      </div>
    </section>
  );
}
