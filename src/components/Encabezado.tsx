/** Encabezado común de sección: etiqueta, título en dos líneas (la segunda en teal) y bajada opcional. */
export default function Encabezado({
  etiqueta,
  titulo,
  destacado,
  bajada,
}: {
  etiqueta: string;
  titulo: string;
  destacado?: string;
  bajada?: string;
}) {
  return (
    <div className="text-center mb-16">
      <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--teal)" }}>
        {etiqueta}
      </p>
      <h2
        className="text-white"
        style={{ fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.25rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
      >
        {titulo}
        {destacado && (
          <>
            <br />
            <span style={{ color: "var(--teal)" }}>{destacado}</span>
          </>
        )}
      </h2>
      {bajada && (
        <p className="max-w-2xl mx-auto mt-6" style={{ color: "var(--ink-muted)", lineHeight: 1.75, fontSize: "1.05rem" }}>
          {bajada}
        </p>
      )}
    </div>
  );
}
