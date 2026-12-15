/* Geometria do simulador: tudo que é cálculo puro, sem React.
   Unidade do desenho: 1 px ≈ 6,29 mm. "Folga" (gap) = distância entre o topo do
   pneu e o para-lama, em px; negativo = pneu entrando no para-lama. */
import type { Carro } from "../data/carros";
import type { Desenho } from "./carroceria";

export const MM_POR_PX = 6.29;
export const ESCALA = 0.0795; // raio em px = diâmetro em mm × ESCALA
export const SOLEIRA = 200; // linha inferior da carroceria (coordenada local)
export const CHAO = 300;
export const ARCO_R = 64; // raio da caixa de roda
export const ARCO_DY = 26; // centro da caixa de roda acima da soleira
export const ARCO_MEIO = Math.sqrt(ARCO_R * ARCO_R - ARCO_DY * ARCO_DY);
export const ARCO_TOPO = SOLEIRA - ARCO_DY - ARCO_R;
export const ACHATAR = 0.93; // usado na arte da abertura
export const TETO = -6;

/** Caixa original: o pneu só entra ~3 cm no para-lama antes de bater por dentro. */
export const LIMITE_CAIXA_ORIGINAL = -5;

export type Modo = "original" | "fixa" | "rosca" | "ar";

/** Faixa de folga de cada suspensão; `max` é relativo à folga de fábrica do carro. */
export const MODOS: { id: Modo; nome: string; dica: string; min: number; max: number }[] = [
  { id: "original", nome: "Original", dica: "Como sai de fábrica.", min: 0, max: 0 },
  { id: "fixa", nome: "Fixa", dica: "Altura definida na montagem. Escolha o quanto baixar.", min: -14, max: -2 },
  { id: "rosca", nome: "Rosca", dica: "Regulagem fina: ajuste a altura quando quiser.", min: -30, max: 0 },
  { id: "ar", nome: "Ar", dica: "Sobe para rodar, desce no chão para estacionar.", min: -40, max: 0 },
];

export type Pneu = { largura: number; perfil: number; aro: number };

/** Diâmetro externo do pneu em mm: aro (pol → mm) + 2 × flanco. */
export const diametroPneu = ({ largura, perfil, aro }: Pneu) => aro * 25.4 + (2 * largura * perfil) / 100;

export const medidaPneu = ({ largura, perfil, aro }: Pneu) => `${largura}/${perfil} R${aro}`;

/** Folga de fábrica entre pneu e para-lama, a partir do vão livre e do pneu de série. */
export function folgaFabrica(c: Carro) {
  const [largura, perfil, aro] = c.pneu;
  const r = diametroPneu({ largura, perfil, aro }) * ESCALA;
  return Math.round(c.vaoLivre / MM_POR_PX - 2 * r + (SOLEIRA - ARCO_TOPO));
}

const meio = (e = 0) => Math.sqrt(ARCO_R * ARCO_R - (ARCO_DY + e) * (ARCO_DY + e));

/** Recorte da caixa de roda (desce abaixo da soleira para a roda aparecer inteira). */
export const furo = (x: number, e = 0) =>
  `M${x - meio(e)} ${SOLEIRA} A${ARCO_R} ${ARCO_R} 0 1 1 ${x + meio(e)} ${SOLEIRA} L${x + meio(e)} 260 L${x - meio(e)} 260 Z`;

/** Só a borda do para-lama. */
export const borda = (x: number, e = 0) =>
  `M${x - meio(e)} ${SOLEIRA} A${ARCO_R} ${ARCO_R} 0 1 1 ${x + meio(e)} ${SOLEIRA}`;

export function estilo(cm: number) {
  if (cm <= 1) return "Arrastando";
  if (cm <= 3) return "No chão";
  if (cm <= 7) return "Stance";
  if (cm <= 10) return "Daily baixo";
  if (cm <= 13) return "Leve rebaixo";
  return "Rebaixado";
}

export const metros = (px: number) => ((px * MM_POR_PX) / 1000).toFixed(2).replace(".", ",");
export const metrosDeMm = (mm: number) => (mm / 1000).toFixed(2).replace(".", ",");

export type EntradaAcerto = {
  carro: Carro;
  desenho: Desenho;
  modo: Modo;
  altura: number; // folga pedida no controle (px)
  arRodando: boolean;
  pneu: Pneu;
  trabalhada: boolean;
};

/** Calcula a posição do carro e as leituras a partir das escolhas do cliente. */
export function calcularAcerto({ carro, desenho, modo, altura, arRodando, pneu, trabalhada }: EntradaAcerto) {
  const m = MODOS.find((x) => x.id === modo) ?? MODOS[0];
  const faixa = { min: m.min, max: folgaFabrica(carro) + m.max };
  const gapPedido =
    modo === "original"
      ? faixa.max
      : modo === "ar"
        ? arRodando
          ? faixa.max
          : faixa.min
        : Math.min(Math.max(altura, faixa.min), faixa.max);

  const r = diametroPneu(pneu) * ESCALA;
  const rAro = pneu.aro * 25.4 * ESCALA;
  // limite físico: a soleira para ~0,6 cm do chão
  const limiteChao = SOLEIRA - ARCO_TOPO + 1 - 2 * r;
  const gapMin = trabalhada ? limiteChao : Math.max(limiteChao, LIMITE_CAIXA_ORIGINAL);
  const gap = Math.max(gapPedido, gapMin);
  const corpoY = CHAO - 2 * r - gap - ARCO_TOPO;
  const vaoPx = CHAO - (corpoY + SOLEIRA);
  const cm = Math.max(1, Math.round((vaoPx * MM_POR_PX) / 10));
  const alturaPx = CHAO - (corpoY + SOLEIRA - (SOLEIRA - (desenho.teto ?? TETO)) * (desenho.achatar ?? ACHATAR));
  const rotulo = modo === "ar" ? (arRodando ? "Rodando" : "No chão") : modo === "original" ? "Original" : estilo(cm);

  return {
    modo: m,
    faixa,
    gap,
    gapPedido,
    gapMin,
    limitadoPeloChao: gapMin === limiteChao,
    diametro: diametroPneu(pneu),
    noLimite: gapPedido <= gapMin + 0.5,
    sliderMin: Math.min(faixa.max, Math.max(faixa.min, Math.ceil(gapMin))),
    dentroCm: Math.max(0, Math.round((-gap * MM_POR_PX) / 10)),
    entrando: gap < 0,
    r,
    rAro,
    cy: CHAO - r,
    corpoY,
    cm,
    alturaPx,
    rotulo,
  };
}
