import { describe, expect, it } from "vitest";
import { CARROS, PADRAO, TIPOS } from "./carros";

describe("catálogo de carros", () => {
  it("tem ids únicos", () => {
    const ids = CARROS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(TIPOS.map((t) => [t.nome, t.id] as const))("tem pelo menos 5 opções de %s", (_, tipo) => {
    expect(CARROS.filter((c) => c.tipo === tipo).length).toBeGreaterThanOrEqual(5);
  });

  it("o carro padrão de cada tipo existe e é do tipo certo", () => {
    for (const t of TIPOS) {
      const c = CARROS.find((x) => x.id === PADRAO[t.id]);
      expect(c?.tipo).toBe(t.id);
    }
  });

  it("as medidas são coerentes", () => {
    for (const c of CARROS) {
      expect(c.entreEixos).toBeLessThan(c.comprimento);
      expect(c.vaoLivre).toBeLessThan(c.altura);
      expect(c.pneu[2]).toBeGreaterThanOrEqual(13);
    }
  });
});
