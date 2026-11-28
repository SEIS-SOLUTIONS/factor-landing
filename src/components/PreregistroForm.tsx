"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import { preregistrar } from "@/app/acciones";
import { MARCA } from "@/config/marca";
import {
  Campo,
  EstadoPreregistro,
  opcionDe,
  Perfil,
  PERFILES,
  perfilPorAncla,
  REGIONES,
  VOLUMENES,
} from "@/lib/preregistro";

const INICIAL: EstadoPreregistro = { estado: "inicial" };

type Valores = Record<"nombre" | "correo" | "telefono" | "organizacion" | "rut" | "region" | "volumen", string>;
const VACIO: Valores = { nombre: "", correo: "", telefono: "", organizacion: "", rut: "", region: "", volumen: "" };

const estiloCampo = (conError: boolean): React.CSSProperties => ({
  background: "rgba(255,255,255,0.06)",
  border: `1px solid ${conError ? "#FF8A80" : "rgba(255,255,255,0.14)"}`,
  color: "#fff",
});

export default function PreregistroForm() {
  const [estado, enviar, enviando] = useActionState(preregistrar, INICIAL);
  const [perfil, setPerfil] = useState<Perfil>("EMPRESA");
  const [valores, setValores] = useState<Valores>(VACIO);
  const [acepta, setAcepta] = useState(false);

  // Los botones del sitio enlazan a #preregistro-<perfil>: preseleccionan el perfil y bajan al formulario.
  useEffect(() => {
    const alCambiarAncla = () => {
      const m = window.location.hash.match(/^#preregistro-(\w+)$/);
      const elegido = m ? perfilPorAncla(m[1]) : null;
      if (!elegido) return;
      setPerfil(elegido);
      document.getElementById("preregistro")?.scrollIntoView({ behavior: "smooth" });
    };
    // El ancla con que se llegó a la página se procesa fuera del render (no hay window durante el prerender).
    const inicial = window.setTimeout(alCambiarAncla, 0);
    window.addEventListener("hashchange", alCambiarAncla);
    return () => {
      window.clearTimeout(inicial);
      window.removeEventListener("hashchange", alCambiarAncla);
    };
  }, []);

  if (estado.estado === "ok") {
    return (
      <div
        role="status"
        className="rounded-3xl p-10 text-center"
        style={{ background: "rgba(0,191,165,0.08)", border: "1px solid rgba(0,191,165,0.25)" }}
      >
        <div className="text-4xl mb-4 inline-block" style={{ color: "var(--teal)" }} aria-hidden>
          ◉
        </div>
        <h3 className="text-white mb-2" style={{ fontWeight: 700, fontSize: "1.4rem" }}>
          ¡Listo! Ya estás en la lista.
        </h3>
        <p style={{ color: "var(--ink-muted)", lineHeight: 1.7 }}>
          Te escribiremos con novedades de {MARCA.nombre} y te avisaremos antes que a nadie cuando abramos.
        </p>
      </div>
    );
  }

  const opcion = opcionDe(perfil);
  const campos = estado.estado === "error" ? (estado.campos ?? {}) : {};
  const error = (c: Campo) => campos[c];
  const cambiar = (k: keyof Valores) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValores((v) => ({ ...v, [k]: e.target.value }));

  const entrada = (
    k: keyof Valores & Campo,
    etiqueta: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    opcional = false,
  ) => (
    <div className="flex flex-col gap-1.5 text-left">
      <label htmlFor={`pr-${k}`} className="text-sm font-semibold text-white/80">
        {etiqueta}
        {opcional && <span className="font-normal text-white/45"> (opcional)</span>}
      </label>
      <input
        id={`pr-${k}`}
        name={k}
        value={valores[k]}
        onChange={cambiar(k)}
        aria-invalid={!!error(k)}
        aria-describedby={error(k) ? `pr-${k}-error` : undefined}
        className="px-4 py-3 rounded-xl text-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]"
        style={estiloCampo(!!error(k))}
        {...props}
      />
      {error(k) && (
        <p id={`pr-${k}-error`} className="text-xs" style={{ color: "#FF8A80" }}>
          {error(k)}
        </p>
      )}
    </div>
  );

  const selector = (k: "region" | "volumen", etiqueta: string, lista: { codigo: string; nombre: string }[]) => (
    <div className="flex flex-col gap-1.5 text-left">
      <label htmlFor={`pr-${k}`} className="text-sm font-semibold text-white/80">
        {etiqueta} <span className="font-normal text-white/45">(opcional)</span>
      </label>
      <select
        id={`pr-${k}`}
        name={k}
        value={valores[k]}
        onChange={cambiar(k)}
        aria-invalid={!!error(k)}
        className="px-4 py-3 rounded-xl text-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]"
        style={estiloCampo(!!error(k))}
      >
        <option value="" style={{ color: "#000" }}>
          Elige una opción
        </option>
        {lista.map((o) => (
          <option key={o.codigo} value={o.codigo} style={{ color: "#000" }}>
            {o.nombre}
          </option>
        ))}
      </select>
      {error(k) && (
        <p className="text-xs" style={{ color: "#FF8A80" }}>
          {error(k)}
        </p>
      )}
    </div>
  );

  return (
    <form
      // Con `action={enviar}` React reinicia el formulario tras cada envío y el perfil elegido volvía al primero
      // cuando había errores. Se envía a mano, dentro de una transición, para conservar lo escrito.
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        startTransition(() => enviar(datos));
      }}
      noValidate
      className="glass relative rounded-3xl p-6 sm:p-10 flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-semibold text-white/80 mb-3 text-left">¿Qué te describe mejor?</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PERFILES.map((p) => {
            const activo = p.valor === perfil;
            return (
              <label
                key={p.valor}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[var(--teal)]"
                style={{
                  background: activo ? "rgba(0,191,165,0.14)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${activo ? "var(--teal)" : "rgba(255,255,255,0.1)"}`,
                  color: activo ? "#fff" : "rgba(255,255,255,0.7)",
                }}
              >
                <input
                  type="radio"
                  name="perfil"
                  value={p.valor}
                  checked={activo}
                  onChange={() => setPerfil(p.valor)}
                  className="accent-[var(--teal)]"
                />
                {p.etiqueta}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {entrada("nombre", "Tu nombre", { autoComplete: "name", required: true, maxLength: 120 })}
        {entrada("correo", "Correo", { type: "email", autoComplete: "email", required: true, maxLength: 254 })}
        {entrada("telefono", "Teléfono o WhatsApp", { type: "tel", autoComplete: "tel", placeholder: "+56 9 1234 5678", maxLength: 20 }, true)}
        {entrada("organizacion", opcion.organizacion, { autoComplete: "organization", maxLength: 160, required: !opcion.organizacionOpcional }, opcion.organizacionOpcional)}
        {entrada("rut", opcion.rut, { placeholder: "76.123.456-7", maxLength: 14 }, true)}
        {selector("region", "Región", REGIONES)}
      </div>
      {selector("volumen", opcion.volumen, VOLUMENES)}

      {/* Trampa para bots: fuera de la vista y del orden de tabulación. */}
      <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Sitio web
          <input name="sitio_web" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="flex flex-col gap-1.5 text-left">
        <label className="flex items-start gap-3 text-sm" style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.6 }}>
          <input
            type="checkbox"
            name="consentimiento"
            value="si"
            checked={acepta}
            onChange={(e) => setAcepta(e.target.checked)}
            aria-invalid={!!error("consentimiento")}
            className="mt-1 accent-[var(--teal)]"
          />
          <span>
            Autorizo a {MARCA.razonSocial} a usar estos datos para contactarme sobre {MARCA.nombre}. Puedo pedir que
            los eliminen cuando quiera.{" "}
            <a href="/privacidad" className="underline" style={{ color: "var(--teal)" }}>
              Cómo tratamos tus datos
            </a>
          </span>
        </label>
        {error("consentimiento") && (
          <p className="text-xs" style={{ color: "#FF8A80" }}>
            {error("consentimiento")}
          </p>
        )}
      </div>

      <div aria-live="polite" className="text-sm text-left" style={{ color: "#FF8A80" }}>
        {estado.estado === "error" ? estado.mensaje : null}
      </div>

      <button
        type="submit"
        disabled={enviando}
        className="btn-teal px-8 py-4 rounded-full text-sm font-bold tracking-wide disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "Quiero preregistrarme"}
      </button>
      <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
        Sin compromiso. Solo novedades de {MARCA.nombre} y acceso anticipado.
      </p>
    </form>
  );
}
