"use client";

/**
 * Ilustração de fundo da abertura: garagem com neon roxo, a logo da Bruta acesa na
 * parede, pinceladas da marca e um sedã preto rebaixado (roda entrando no para-lama),
 * refletido no piso. Desenho próprio, feito com as peças do simulador.
 */
import Logo from "@/components/ui/Logo";
import { ACHATAR, ARCO_MEIO, ARCO_TOPO, CHAO, ESCALA, Roda, SEDA_TRACADO, SOLEIRA, borda, furo } from "@/features/simulador";

const md = SEDA_TRACADO;
const PNEU_MM = 18 * 25.4 + 2 * ((225 * 35) / 100); // 225/35 R18
const r = PNEU_MM * ESCALA;
const rAro = 18 * 25.4 * ESCALA;
const gap = -6; // roda entrando no para-lama
const corpoY = CHAO - 2 * r - gap - ARCO_TOPO;
const COR = "#0d0b10";

function Pincelada({ d, id }: { d: string; id: string }) {
  return <path d={d} fill={`url(#${id})`} filter="url(#arte-aspereza)" />;
}

export default function AberturaArte({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="arte-ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0812" />
          <stop offset="0.7" stopColor="#170d2a" />
          <stop offset="1" stopColor="#1d0f35" />
        </linearGradient>
        <linearGradient id="arte-piso" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1027" />
          <stop offset="1" stopColor="#07060a" />
        </linearGradient>
        <linearGradient id="arte-pinc1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff5bd6" />
          <stop offset="0.6" stopColor="#8a3dff" />
          <stop offset="1" stopColor="#5b21d6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="arte-pinc2" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="0.7" stopColor="#3d63ff" />
          <stop offset="1" stopColor="#3d63ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="arte-borda-roxa" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff5bd6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="arte-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="arte-mascara-reflexo" maskUnits="userSpaceOnUse" x="0" y="700" width="1600" height="200">
          <rect x="0" y="700" width="1600" height="200" fill="url(#arte-fade)" />
        </mask>
        <radialGradient id="arte-brilho-chao">
          <stop offset="0" stopColor="#9b4dff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#9b4dff" stopOpacity="0" />
        </radialGradient>
        <filter id="arte-neon" x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="9" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="arte-glow-logo" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="14" in="SourceAlpha" result="a" />
          <feFlood floodColor="#9b4dff" floodOpacity="0.7" />
          <feComposite in2="a" operator="in" result="g" />
          <feMerge>
            <feMergeNode in="g" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="arte-aspereza">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.6" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="26" />
        </filter>
        <filter id="arte-desfoque">
          <feGaussianBlur stdDeviation="18" />
        </filter>

        {/* peças do carro (mesmos ids do simulador, definição idêntica) */}
        <linearGradient id="reflexo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.38" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.5" stopColor="#000" stopOpacity="0.12" />
          <stop offset="0.56" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="arte-luz-lateral" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff5bd6" stopOpacity="0.22" />
          <stop offset="0.35" stopColor="#8a3dff" stopOpacity="0.05" />
          <stop offset="0.7" stopColor="#8a3dff" stopOpacity="0" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="vidro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3c44" />
          <stop offset="0.45" stopColor="#121316" />
          <stop offset="0.55" stopColor="#24262c" />
          <stop offset="1" stopColor="#0a0a0c" />
        </linearGradient>
        <radialGradient id="pneu">
          <stop offset="0.6" stopColor="#1d1c20" />
          <stop offset="0.9" stopColor="#0d0d0f" />
          <stop offset="1" stopColor="#050506" />
        </radialGradient>
        <radialGradient id="disco">
          <stop offset="0" stopColor="#2a2a2e" />
          <stop offset="0.7" stopColor="#6d6e74" />
          <stop offset="1" stopColor="#3b3c40" />
        </radialGradient>
        <mask id="arte-furos" maskUnits="userSpaceOnUse" x="-50" y="-120" width="900" height="400">
          <rect x="-50" y="-120" width="900" height="400" fill="#fff" />
          {md.rodas.map((x) => (
            <path key={x} d={furo(x)} fill="#000" />
          ))}
        </mask>
      </defs>

      {/* parede */}
      <rect width="1600" height="900" fill="url(#arte-ceu)" />
      {Array.from({ length: 34 }, (_, i) => (
        <line key={i} x1={i * 48} y1="0" x2={i * 48} y2="700" stroke="#1d1530" strokeWidth="2" />
      ))}

      {/* tubos de neon no teto */}
      <g filter="url(#arte-neon)" strokeLinecap="round">
        <line x1="760" y1="60" x2="1520" y2="60" stroke="#c9a3ff" strokeWidth="6" />
        <line x1="900" y1="120" x2="1440" y2="120" stroke="#b27bff" strokeWidth="5" />
        <line x1="1560" y1="180" x2="1560" y2="640" stroke="#a45cff" strokeWidth="6" />
        <line x1="720" y1="230" x2="720" y2="640" stroke="#ff5bd6" strokeWidth="4" opacity="0.7" />
      </g>

      {/* pinceladas da marca */}
      <Pincelada id="arte-pinc1" d="M-40 640 C300 560 700 520 1180 500 L1200 560 C760 580 360 640 -20 740 Z" />
      <Pincelada id="arte-pinc2" d="M1640 250 C1360 300 1120 330 860 330 L850 380 C1120 390 1380 370 1660 330 Z" />

      {/* logo acesa na parede */}
      <g filter="url(#arte-glow-logo)">
        <Logo x="900" y="150" width="560" height="211" />
      </g>

      {/* piso */}
      <rect x="0" y="700" width="1600" height="200" fill="url(#arte-piso)" />
      <line x1="0" y1="700" x2="1600" y2="700" stroke="#3a2a55" strokeWidth="2" />
      <ellipse cx="1180" cy="708" rx="520" ry="46" fill="url(#arte-brilho-chao)" />

      {/* carro */}
      <g id="arte-carro" transform="translate(790 400)">
        <ellipse cx="400" cy={CHAO} rx="340" ry="9" fill="#000" opacity="0.85" filter="url(#arte-desfoque)" />
        <g transform={`translate(0 ${corpoY})`}>
          {md.rodas.map((x) => (
            <path key={x} d={`${borda(x)} Z`} fill="#050407" />
          ))}
        </g>
        {md.rodas.map((x, i) => (
          <Roda key={i} x={x} y={CHAO - r} r={r} rAro={rAro} cor="#1a181e" />
        ))}
        <g transform={`translate(0 ${corpoY})`}>
          <g mask="url(#arte-furos)">
            <g transform={`translate(0 ${SOLEIRA}) scale(1 ${md.achatar ?? ACHATAR}) translate(0 ${-SOLEIRA})`}>
              <path d={md.lataria} fill={COR} />
              <path d={md.lataria} fill="url(#reflexo)" />
              <path d={md.lataria} fill="url(#arte-luz-lateral)" />
              <path d={md.lataria} fill="none" stroke="url(#arte-borda-roxa)" strokeWidth="2" />
              <path d={md.vinco} fill="none" stroke="rgba(201,163,255,.55)" strokeWidth="1.6" />
              <path d={md.dlo} fill="url(#vidro)" stroke="#0a0a0c" strokeWidth="3" strokeLinejoin="round" />
              {md.pilares.map((d) => (
                <path key={d} d={d} fill="#0a0a0c" />
              ))}
              {md.costuras.map((d) => (
                <path key={d} d={d} fill="none" stroke="rgba(0,0,0,.5)" strokeWidth="1.5" />
              ))}
              {md.macanetas.map((x) => (
                <rect key={x} x={x} y={md.macanetaY ?? 88} width="24" height="5" rx="2.5" fill="rgba(0,0,0,.5)" />
              ))}
              <path d={md.retrovisor} fill={COR} stroke="rgba(201,163,255,.4)" strokeWidth="1.5" />
              <path d={md.grade} fill="#08070a" />
              <path d={md.farol} fill="#f4efff" filter="url(#arte-neon)" />
              <path d={md.lanterna} fill="#ff2e4d" filter="url(#arte-neon)" />
            </g>
            <path
              d={`M${md.rodas[0] + ARCO_MEIO - 4} 182 L${md.rodas[1] - ARCO_MEIO + 4} 182 L${md.rodas[1] - ARCO_MEIO + 4} 201 L${md.rodas[0] + ARCO_MEIO - 4} 201 Z`}
              fill="#08070a"
              opacity="0.6"
            />
          </g>
          <path d={`M${md.fim - 92} 196 L${md.fim - 8} 191 L${md.fim - 14} 204 L${md.fim - 96} 205 Z`} fill="#08070a" />
          <path d={`M${md.inicio + 8} 192 L${md.inicio + 74} 196 L${md.inicio + 74} 204 L${md.inicio + 14} 204 Z`} fill="#08070a" />
          {md.rodas.map((x) => (
            <g key={x}>
              <path d={borda(x)} fill="none" stroke={COR} strokeWidth="6" />
              <path d={borda(x)} fill="none" stroke="rgba(201,163,255,.35)" strokeWidth="1.4" transform="translate(0 -2.5)" />
            </g>
          ))}
        </g>
      </g>

      {/* reflexo no piso */}
      <g mask="url(#arte-mascara-reflexo)">
        <use href="#arte-carro" transform="translate(0 1400) scale(1 -1)" />
      </g>
    </svg>
  );
}
