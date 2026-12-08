/** Flecha dentro de un círculo que gira al pasar el cursor sobre el enlace que la contiene. */
export default function Flecha({ lado = 34 }: { lado?: number }) {
  return (
    <span
      aria-hidden
      className="e-ar flex-none rounded-full border border-white/40"
      style={{ width: lado, height: lado }}
    >
      →
    </span>
  );
}
