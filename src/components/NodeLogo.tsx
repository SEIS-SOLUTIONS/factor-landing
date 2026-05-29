// The "Dynamic Node" — two parallel lines connected by a central node
// Bottom line = invoice (asset), Top line = capital (liquidity), Node = Factor
export default function NodeLogo({ size = 96 }: { size?: number }) {
  const w = size;
  const h = size * 0.55;
  const cy = h / 2;
  const nodeR = size * 0.075;
  const lineY1 = cy - h * 0.22;
  const lineY2 = cy + h * 0.22;
  const lineX1 = size * 0.08;
  const lineX2 = size * 0.92;
  const nodeX = size * 0.5;

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Factor node logo"
      role="img"
    >
      {/* Top line — capital */}
      <line
        x1={lineX1}
        y1={lineY1}
        x2={lineX2}
        y2={lineY1}
        stroke="rgba(255,255,255,0.9)"
        strokeWidth={size * 0.03}
        strokeLinecap="round"
        className="node-line"
        style={{ animationDelay: "0.2s" }}
      />

      {/* Bottom line — invoice */}
      <line
        x1={lineX1}
        y1={lineY2}
        x2={lineX2}
        y2={lineY2}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth={size * 0.02}
        strokeLinecap="round"
        className="node-line"
        style={{ animationDelay: "0.4s" }}
      />

      {/* Connector from node to both lines */}
      <line
        x1={nodeX}
        y1={lineY1}
        x2={nodeX}
        y2={lineY2}
        stroke="var(--teal)"
        strokeWidth={size * 0.015}
        opacity={0.5}
        strokeDasharray="3 3"
      />

      {/* Central node — Factor */}
      <circle
        cx={nodeX}
        cy={cy}
        r={nodeR + size * 0.02}
        fill="var(--teal)"
        opacity={0.15}
      />
      <circle
        cx={nodeX}
        cy={cy}
        r={nodeR}
        fill="var(--teal)"
        className="animate-pulse-node"
      />

      {/* Left endpoint dots */}
      <circle cx={lineX1} cy={lineY1} r={size * 0.02} fill="rgba(255,255,255,0.4)" />
      <circle cx={lineX1} cy={lineY2} r={size * 0.015} fill="rgba(255,255,255,0.2)" />

      {/* Right endpoint dots */}
      <circle cx={lineX2} cy={lineY1} r={size * 0.02} fill="rgba(255,255,255,0.4)" />
      <circle cx={lineX2} cy={lineY2} r={size * 0.015} fill="rgba(255,255,255,0.2)" />
    </svg>
  );
}
