import { describe, expect, it } from "vitest";
import { CARROS } from "../data/carros";
import { desenhar } from "./carroceria";
import { MM_POR_PX } from "./geometria";

const parametricos = CARROS.filter((c) => !c.tracado);

describe("desenho a partir das medidas", () => {
  it.each(parametricos.map((c) => [c.nome, c] as const))("%s: comprimento e entre-eixos em escala", (_, c) => {
    const d = desenhar(c);
    expect(d.fim - d.inicio).toBeCloseTo(c.comprimento / MM_POR_PX, 0);
    expect(d.rodas[1] - d.rodas[0]).toBeCloseTo(c.entreEixos / MM_POR_PX, 0);
  });

  it.each(parametricos.map((c) => [c.nome, c] as const))("%s: rodas ficam dentro da carroceria", (_, c) => {
    const d = desenhar(c);
    expect(d.rodas[0]).toBeGreaterThan(d.inicio);
    expect(d.rodas[1]).toBeLessThan(d.fim);
  });

  it("não gera números inválidos no SVG", () => {
    for (const c of parametricos) {
      const d = desenhar(c);
      const tudo = [d.lataria, d.dlo, d.farol, d.lanterna, d.grade, d.vinco, d.retrovisor, ...d.pilares, ...d.costuras].join(" ");
      expect(tudo).not.toMatch(/NaN|undefined|Infinity/);
      expect(d.lataria.startsWith("M")).toBe(true);
    }
  });
});
