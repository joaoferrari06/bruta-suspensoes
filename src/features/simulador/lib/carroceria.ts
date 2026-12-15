/* Gera a silhueta lateral de um carro a partir das medidas reais
   (comprimento, entre-eixos, altura, vão livre). Frente para a direita.
   Coordenadas locais: soleira em y = 200, 1 px ≈ 6,29 mm. */
import type { Carro } from "../data/carros";

export type Desenho = {
  nome: string;
  exemplo: string;
  rodas: [number, number];
  lataria: string;
  dlo: string; // área dos vidros
  pilares: string[];
  costuras: string[];
  macanetas: number[];
  retrovisor: string;
  farol: string;
  lanterna: string;
  grade: string;
  vinco: string;
  marca: [number, number];
  extra?: string[];
  inicio: number; // traseira (x)
  fim: number; // frente (x)
  achatar?: number;
  teto?: number;
  macanetaY?: number;
};

const S = 200;
const MM = 6.29;
const ARCO_MEIO = Math.sqrt(64 * 64 - 26 * 26);

type P = [number, number, boolean?]; // x, y, canto vivo

const f = (n: number) => Math.round(n * 10) / 10;

// Catmull-Rom fechado com cantos opcionais → curvas Bézier
function suave(pts: P[], fechar = true) {
  const n = pts.length;
  const at = (i: number) => pts[(i + n) % n];
  const tan = (i: number): [number, number] => {
    const p = at(i);
    if (p[2] || (!fechar && (i === 0 || i === n - 1))) return [0, 0];
    const a = at(i - 1);
    const b = at(i + 1);
    return [(b[0] - a[0]) / 6, (b[1] - a[1]) / 6];
  };
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const fim = fechar ? n : n - 1;
  for (let i = 0; i < fim; i++) {
    const p = at(i);
    const q = at(i + 1);
    const t1 = tan(i);
    const t2 = tan(i + 1);
    d += ` C${f(p[0] + t1[0])} ${f(p[1] + t1[1])} ${f(q[0] - t2[0])} ${f(q[1] - t2[1])} ${f(q[0])} ${f(q[1])}`;
  }
  return fechar ? d + " Z" : d;
}

const poli = (pts: [number, number][]) => "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L") + " Z";

// ponto da reta a→b na altura y
const naAltura = (a: [number, number], b: [number, number], y: number) =>
  a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]);

export function desenhar(c: Carro, centro = 400): Desenho {
  const L = c.comprimento / MM;
  const WB = c.entreEixos / MM;
  const H = (c.altura - c.vaoLivre) / MM; // soleira → teto
  const T = S - H;
  const balanco = L - WB;
  const parteFrente =
    c.balancoDianteiro !== undefined
      ? c.balancoDianteiro / MM
      : balanco * (c.tipo === "hatch" ? 0.57 : c.tipo === "seda" ? 0.45 : c.porte === "media" ? 0.42 : 0.5);
  const R0 = centro - L / 2;
  const F = R0 + L;
  const xf = F - parteFrente;
  const xr = xf - WB;

  const picape = c.tipo === "picape";
  const media = c.porte === "media";

  // linhas principais (frações da altura da carroceria), calibradas pelo sedã traçado de foto
  const seda = c.tipo === "seda";
  const yCapo = S - H * (media ? 0.6 : picape ? 0.57 : seda ? 0.64 : 0.6); // base do para-brisa
  const yNariz = S - H * (media ? 0.58 : picape ? 0.47 : seda ? 0.5 : 0.47);
  const cowl = xf - WB * (media ? 0.3 : seda ? 0.25 : 0.27);
  const wsTop = xf - WB * (media ? 0.47 : seda ? 0.48 : picape ? 0.48 : 0.52);

  const frente: P[] = [
    [cowl, yCapo, true],
    [cowl + (F - cowl) * 0.5, yCapo + H * (media ? 0.01 : 0.05)],
    [F - (media ? 6 : 14), yNariz],
    [F, S - H * (media ? 0.32 : 0.28)],
    [F - 3, S - H * 0.07],
    [F - 16, S - 1, true],
  ];

  let traseira: P[];
  let dloTras: [number, number][]; // topo, base
  let cabTras = 0;
  let yCacamba = 0;
  const topoVidro = T + H * 0.075;
  const yJanela = yCapo + H * 0.03;

  if (c.tipo === "hatch") {
    const fimTeto = R0 + L * 0.1;
    traseira = [
      [R0 + 12, S - 1, true],
      [R0 + 2, S - H * 0.24],
      [R0 + 2, S - H * 0.5],
      [R0 + 7, S - H * 0.62],
      [R0 + L * 0.035, T + H * 0.17],
      [fimTeto, T + H * 0.015],
      [(fimTeto + wsTop) / 2, T],
    ];
    dloTras = [
      [R0 + L * 0.17, topoVidro],
      [R0 + L * 0.115, yJanela - H * 0.02],
    ];
  } else if (seda) {
    const yDeck = S - H * 0.68;
    const deckFim = xr - WB * 0.1;
    const cTop = xr + WB * 0.14;
    traseira = [
      [R0 + 10, S - 1, true],
      [R0 + 1, S - H * 0.26],
      [R0 + 3, yDeck + H * 0.08],
      [R0 + 18, yDeck],
      [deckFim, yDeck - H * 0.03, true],
      [cTop, T + H * 0.04],
      [(cTop + wsTop) / 2, T],
    ];
    dloTras = [
      [cTop + 16, topoVidro],
      [xr + WB * 0.02, yJanela - H * 0.02],
    ];
  } else {
    yCacamba = S - H * (media ? 0.53 : 0.56);
    const teto = WB * (c.cabine === "dupla" ? (media ? 0.39 : 0.36) : 0.13);
    cabTras = wsTop - teto - H * 0.06;
    traseira = [
      [R0 + 6, S - 1, true],
      [R0, S - H * 0.2],
      [R0, yCacamba, true],
      [cabTras, yCacamba, true],
      [cabTras + 4, T + H * 0.06],
      [cabTras + 22, T],
    ];
    dloTras = [
      [cabTras + 14, topoVidro],
      [cabTras + 10, yJanela],
    ];
  }

  const pontos: P[] = [...traseira, [wsTop, T + H * 0.015], ...frente];
  const lataria = suave(pontos).replace(/ Z$/, ` L${f(R0 + 12)} ${S} Z`);

  // vidros: base na linha de cintura, frente seguindo o para-brisa
  const frenteBaixo: [number, number] = [cowl - 12, yJanela];
  const frenteAlto: [number, number] = [naAltura([cowl, yCapo], [wsTop, T], topoVidro) - 7, topoVidro];
  const [trasAlto, trasBaixo] = dloTras;
  const dlo = poli([frenteBaixo, frenteAlto, trasAlto, trasBaixo]);

  const pilares: string[] = [];
  const costuras: string[] = [];
  const macanetas: number[] = [];
  // porta dianteira começa logo atrás do para-lama da frente
  const portaFrente = Math.min(cowl - 4, xf - ARCO_MEIO - 14);
  const arcoTras = xr + ARCO_MEIO + 8;
  costuras.push(`M${f(portaFrente + 2)} ${f(yJanela)} C${f(portaFrente - 2)} ${f(yJanela + H * 0.2)} ${f(portaFrente - 2)} ${f(S - H * 0.2)} ${f(portaFrente + 2)} ${f(S - 4)}`);

  const ladoTras = Math.max(trasBaixo[0], trasAlto[0]);
  if (c.portas === 4) {
    const b = frenteAlto[0] - (frenteAlto[0] - ladoTras) * (picape ? 0.52 : 0.5);
    pilares.push(poli([[b, topoVidro], [b + 9, topoVidro], [b + 8, yJanela], [b - 1, yJanela]]));
    costuras.push(`M${f(b + 4)} ${f(yJanela)} L${f(b + 4)} ${f(S - 4)}`);
    const trasPorta = picape ? cabTras + 4 : Math.max(arcoTras + 6, trasBaixo[0] + 4);
    costuras.push(
      picape
        ? `M${f(trasPorta)} ${f(yJanela)} L${f(trasPorta)} ${f(S - 4)}`
        : `M${f(trasPorta)} ${f(yJanela)} C${f(trasPorta + 2)} ${f(yJanela + H * 0.2)} ${f(arcoTras + 4)} ${f(S - H * 0.28)} ${f(arcoTras)} ${f(S - H * 0.14)}`,
    );
    macanetas.push(b - 32, trasPorta - 34);
  } else {
    const b = picape ? cabTras + 4 : ladoTras + (frenteAlto[0] - ladoTras) * 0.28;
    if (!picape) {
      // vidro traseiro fixo separado da porta
      pilares.push(poli([[b - 1, topoVidro], [b + 7, topoVidro], [b + 6, yJanela], [b - 2, yJanela]]));
    }
    costuras.push(`M${f(b + 3)} ${f(yJanela)} L${f(b + 3)} ${f(S - 4)}`);
    macanetas.push(b - 32);
  }

  if (picape) {
    // coluna traseira da cabine
    pilares.push(poli([[cabTras + 6, topoVidro], [cabTras + 16, topoVidro], [cabTras + 14, yJanela], [cabTras + 4, yJanela]]));
    costuras.push(`M${f(R0 + 3)} ${f(yCacamba + 6)} L${f(R0 + 3)} ${f(S - H * 0.2)}`);
  }

  const espelhoX = cowl - 4;
  const retrovisor = poli([
    [espelhoX, yJanela + 2],
    [espelhoX - 4, yJanela - 16],
    [espelhoX - 24, yJanela - 18],
    [espelhoX - 28, yJanela - 4],
  ]);

  const farol = media
    ? poli([[F - 44, yNariz + 2], [F - 5, yNariz + 3], [F - 3, yNariz + 22], [F - 40, yNariz + 18]])
    : poli([[F - 54, yNariz + 2], [F - 12, yNariz + 6], [F - 3, yNariz + 18], [F - 46, yNariz + 14]]);

  let lanterna: string;
  if (picape) lanterna = poli([[R0, yCacamba + 6], [R0 + 9, yCacamba + 6], [R0 + 9, yCacamba + H * 0.3], [R0, yCacamba + H * 0.3]]);
  else if (c.tipo === "seda") {
    const yD = S - H * 0.68;
    lanterna = poli([[R0 + 2, yD + 6], [R0 + 44, yD + 4], [R0 + 40, yD + H * 0.15], [R0 + 2, yD + H * 0.17]]);
  } else lanterna = poli([[R0 + 2, S - H * 0.62], [R0 + 18, S - H * 0.62], [R0 + 17, S - H * 0.42], [R0 + 2, S - H * 0.4]]);

  const grade = poli([[F - 44, S - H * 0.22], [F - 4, S - H * 0.22], [F - 5, S - H * 0.11], [F - 42, S - H * 0.11]]);
  const yVinco = yJanela + H * 0.16;
  const vinco = `M${f(R0 + 8)} ${f(yVinco + 2)} C${f(R0 + L * 0.35)} ${f(yVinco - 2)} ${f(R0 + L * 0.7)} ${f(yVinco - 3)} ${f(F - 10)} ${f(yNariz + H * 0.12)}`;

  const extra = picape ? [`M${f(R0 + 2)} ${f(yCacamba + 1)} L${f(cabTras - 2)} ${f(yCacamba + 1)}`] : undefined;

  return {
    nome: c.nome,
    exemplo: c.anos,
    rodas: [f(xr), f(xf)],
    lataria,
    dlo,
    pilares,
    costuras,
    macanetas,
    macanetaY: yJanela + H * 0.08,
    retrovisor,
    farol,
    lanterna,
    grade,
    vinco,
    marca: [f(picape ? (cabTras + cowl) / 2 : (xr + xf) / 2), f(S - H * 0.26)],
    extra,
    inicio: f(R0),
    fim: f(F),
    achatar: 1,
    teto: f(T),
  };
}
