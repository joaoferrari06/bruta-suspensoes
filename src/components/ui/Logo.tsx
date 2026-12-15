/**
 * Logo da Bruta Suspensões redesenhada em vetor a partir da arte do Instagram
 * (sem o ícone do Instagram): "BRUTA" cromado em itálico + "Suspensões" manuscrito
 * em degradê rosa → roxo, com o traço embaixo.
 * Fontes: Archivo Black e Kaushan Script (Google Fonts).
 */
type Props = { className?: string; titulo?: string } & Omit<React.SVGProps<SVGSVGElement>, "viewBox">;

export default function Logo({ className, titulo = "Bruta Suspensões", ...resto }: Props) {
  const fonteA = "var(--font-logo-a), 'Archivo Black', 'Arial Black', sans-serif";
  const fonteB = "var(--font-logo-b), 'Kaushan Script', 'Brush Script MT', cursive";
  return (
    <svg className={className} viewBox="0 0 340 128" role="img" aria-label={titulo} {...resto}>
      <defs>
        <linearGradient id="logo-cromo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.38" stopColor="#eeeef2" />
          <stop offset="0.5" stopColor="#8e8e99" />
          <stop offset="0.6" stopColor="#d9d9e0" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="logo-rosa" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff5bd6" />
          <stop offset="0.55" stopColor="#c255ff" />
          <stop offset="1" stopColor="#8a3dff" />
        </linearGradient>
        <linearGradient id="logo-rosa-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd6f6" />
          <stop offset="0.45" stopColor="#ff6ddc" />
          <stop offset="1" stopColor="#9b45ff" />
        </linearGradient>
      </defs>

      {/* BRUTA */}
      <g transform="translate(20 0) skewX(-12)" fontFamily={fonteA} fontSize="74" letterSpacing="-1">
        <text x="16" y="72" fill="#000" opacity="0.55" transform="translate(3 4)">
          BRUTA
        </text>
        <text x="16" y="72" fill="none" stroke="#0b0a0f" strokeWidth="9" strokeLinejoin="round">
          BRUTA
        </text>
        <text x="16" y="72" fill="url(#logo-cromo)" stroke="#2b2a33" strokeWidth="1.2">
          BRUTA
        </text>
      </g>

      {/* Suspensões */}
      <g transform="rotate(-3 180 104)" fontFamily={fonteB} fontSize="44">
        <text x="62" y="110" fill="none" stroke="#0b0a0f" strokeWidth="6" strokeLinejoin="round">
          Suspensões
        </text>
        <text x="62" y="110" fill="url(#logo-rosa-v)" stroke="#fff" strokeWidth="0.8" strokeOpacity="0.55">
          Suspensões
        </text>
      </g>

      {/* traço embaixo */}
      <path d="M66 123 C140 117 230 112 318 106 L316 110 C230 117 140 122 68 127 Z" fill="url(#logo-rosa)" />
    </svg>
  );
}
