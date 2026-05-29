"use client";
import { useState } from "react";

export default function WaitlistSection() {
  const [role, setRole] = useState<"empresa" | "ejecutivo">("empresa");
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // In production: POST to your API here
    setSubmitted(true);
  }

  return (
    <section id="waitlist" className="section-container py-28 text-center">
      <p
        className="text-xs font-semibold tracking-widest uppercase mb-4"
        style={{ color: "var(--teal)" }}
      >
        Únete a la red
      </p>
      <h2
        className="text-white mb-4"
        style={{
          fontWeight: 800,
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          letterSpacing: "-0.03em",
        }}
      >
        Sé parte de la primera
        <br />
        <span style={{ color: "var(--teal)" }}>conexión financiera.</span>
      </h2>
      <p
        className="mb-12"
        style={{ color: "var(--ink-muted)", lineHeight: 1.75, fontSize: "1.05rem" }}
      >
        Estamos en etapa de lista de espera. Regístrate ahora para acceder
        primero cuando Factor abra sus puertas.
      </p>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Role toggle */}
          <div
            className="flex rounded-full p-1 mx-auto mb-2"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              width: "fit-content",
            }}
          >
            {(["empresa", "ejecutivo"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                style={{
                  background:
                    role === r ? "var(--teal)" : "transparent",
                  color:
                    role === r ? "var(--ink)" : "rgba(255,255,255,0.5)",
                  textTransform: "capitalize",
                }}
              >
                {r === "empresa" ? "Tengo facturas" : "Tengo capital"}
              </button>
            ))}
          </div>

          {/* Email input + submit */}
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              placeholder={
                role === "empresa"
                  ? "email@miempresa.cl"
                  : "ejecutivo@inversiones.cl"
              }
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-4 rounded-full text-sm outline-none transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = "var(--teal)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(255,255,255,0.1)")
              }
            />
            <button
              type="submit"
              className="btn-teal px-8 py-4 rounded-full text-sm font-bold tracking-wide whitespace-nowrap"
            >
              Reservar mi lugar
            </button>
          </div>

          <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.3)" }}>
            Sin spam. Sin compromisos. Solo acceso anticipado.
          </p>
        </form>
      ) : (
        <div
          className="rounded-3xl p-10"
          style={{
            background: "rgba(0,191,165,0.08)",
            border: "1px solid rgba(0,191,165,0.25)",
          }}
        >
          <div
            className="text-4xl mb-4 animate-pulse-node inline-block"
            style={{ color: "var(--teal)" }}
          >
            ◉
          </div>
          <h3
            className="text-white mb-2"
            style={{ fontWeight: 700, fontSize: "1.4rem", letterSpacing: "-0.02em" }}
          >
            Conexión establecida.
          </h3>
          <p style={{ color: "var(--ink-muted)", lineHeight: 1.7 }}>
            Te avisaremos en cuanto Factor esté listo para ti.
            Eres parte de la primera red financiera de Chile.
          </p>
        </div>
      )}
    </section>
  );
}
