/* Roda + pneu desenhados em SVG, centrados em (x, y). */
export function Roda({ x, y, r, rAro, cor }: { x: number; y: number; r: number; rAro: number; cor: string }) {
  const cubo = rAro * 0.24;
  const R = rAro * 0.9;
  return (
    <g className="sim__roda" style={{ transform: `translate(${x}px, ${y}px)` }}>
      <circle r={r} fill="url(#pneu)" />
      <circle r={r - 2.5} fill="none" stroke="#24232b" strokeWidth="3" strokeDasharray="2 3" />
      <circle r={(r + rAro) / 2} fill="none" stroke="rgba(255,255,255,.05)" strokeWidth={r - rAro - 4} />
      <circle r={rAro} fill="#0b0b0f" />
      <circle r={rAro * 0.64} fill="url(#disco)" />
      <path
        d={`M${-rAro * 0.5} ${-rAro * 0.34} A${rAro * 0.6} ${rAro * 0.6} 0 0 1 ${-rAro * 0.12} ${-rAro * 0.6} L${-rAro * 0.08} ${-rAro * 0.42} A${rAro * 0.42} ${rAro * 0.42} 0 0 0 ${-rAro * 0.36} ${-rAro * 0.22} Z`}
        fill="#c8242f"
      />
      <g fill={cor} stroke="rgba(0,0,0,.35)" strokeWidth="0.8" style={{ transition: "fill .3s" }}>
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d={`M-4 ${-cubo} L-10 ${-R} L-3.5 ${-R} L-0.8 ${-cubo} Z`} />
            <path d={`M4 ${-cubo} L10 ${-R} L3.5 ${-R} L0.8 ${-cubo} Z`} />
          </g>
        ))}
        <circle r={cubo} />
      </g>
      <circle r={rAro - 1.5} fill="none" stroke={cor} strokeWidth="3" style={{ transition: "stroke .3s" }} />
      <circle r={rAro - 1.5} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
      <circle r={cubo * 0.45} fill="#0b0b0f" />
    </g>
  );
}
