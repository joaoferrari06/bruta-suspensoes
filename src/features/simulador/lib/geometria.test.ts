import { describe, expect, it } from "vitest";
import { CARROS } from "../data/carros";
import { SEDA_TRACADO } from "../data/sedaTracado";
import { desenhar } from "./carroceria";
import { calcularAcerto, diametroPneu, estilo, folgaFabrica, medidaPneu, MM_POR_PX, type Modo } from "./geometria";

const pneuDeSerie = (c: (typeof CARROS)[number]) => ({ largura: c.pneu[0], perfil: c.pneu[1], aro: c.pneu[2] });
const acerto = (c: (typeof CARROS)[number], modo: Modo, extra: Partial<Parameters<typeof calcularAcerto>[0]> = {}) =>
  calcularAcerto({
    carro: c,
    desenho: c.tracado ? SEDA_TRACADO : desenhar(c),
    modo,
    altura: 0,
    arRodando: false,
    pneu: pneuDeSerie(c),
    trabalhada: true,
    ...extra,
  });

describe("pneu", () => {
  it("calcula o diâmetro externo em mm", () => {
    // 205/55 R16 → 16 × 25,4 + 2 × 112,75 = 631,9 mm
    expect(diametroPneu({ largura: 205, perfil: 55, aro: 16 })).toBeCloseTo(631.9, 1);
  });
  it("formata a medida como no flanco do pneu", () => {
    expect(medidaPneu({ largura: 215, perfil: 40, aro: 18 })).toBe("215/40 R18");
  });
});

describe("altura original", () => {
  it.each(CARROS.map((c) => [c.nome, c] as const))("%s: vão livre de fábrica bate com a ficha (±1 cm)", (_, c) => {
    const { cm } = acerto(c, "original");
    expect(Math.abs(cm - c.vaoLivre / 10)).toBeLessThanOrEqual(1);
  });
});

describe("rebaixamento", () => {
  it.each(CARROS.map((c) => [c.nome, c] as const))("%s: qualquer suspensão deixa o carro igual ou mais baixo", (_, c) => {
    const original = acerto(c, "original").cm;
    for (const modo of ["fixa", "rosca", "ar"] as const) {
      expect(acerto(c, modo, { altura: -100 }).cm).toBeLessThanOrEqual(original);
    }
  });

  it("a ar: estacionado fica mais baixo que rodando", () => {
    const c = CARROS[0]!;
    expect(acerto(c, "ar", { arRodando: false }).cm).toBeLessThan(acerto(c, "ar", { arRodando: true }).cm);
  });

  it("nunca mostra vão livre menor que 1 cm", () => {
    for (const c of CARROS) expect(acerto(c, "ar", { pneu: { largura: 275, perfil: 30, aro: 22 } }).cm).toBeGreaterThanOrEqual(1);
  });

  it("caixa original limita o pneu a ~3 cm dentro do para-lama", () => {
    for (const c of CARROS) {
      const r = acerto(c, "ar", { trabalhada: false, pneu: { largura: 225, perfil: 35, aro: 20 } });
      expect(r.dentroCm).toBeLessThanOrEqual(Math.ceil((5 * MM_POR_PX) / 10));
    }
  });

  it("controle de altura nunca começa acima do topo da faixa", () => {
    for (const c of CARROS) {
      const r = acerto(c, "rosca");
      expect(r.sliderMin).toBeLessThanOrEqual(r.faixa.max);
    }
  });
});

describe("folga de fábrica", () => {
  it("fica numa faixa plausível para todos os carros", () => {
    for (const c of CARROS) {
      const g = folgaFabrica(c);
      expect(g).toBeGreaterThan(-5);
      expect(g).toBeLessThan(40);
    }
  });
});

describe("estilo", () => {
  it("dá nome à altura", () => {
    expect(estilo(1)).toBe("Arrastando");
    expect(estilo(5)).toBe("Stance");
    expect(estilo(9)).toBe("Daily baixo");
    expect(estilo(20)).toBe("Rebaixado");
  });
});
