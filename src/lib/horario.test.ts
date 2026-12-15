import { describe, expect, it } from "vitest";
import { agoraBrasilia, situacao } from "./horario";

// Datas em UTC; Brasília = UTC−3
const em = (iso: string) => new Date(iso);

describe("horário de funcionamento", () => {
  it("converte para o fuso de Brasília", () => {
    const a = agoraBrasilia(em("2026-12-15T13:30:00Z")); // terça, 10h30 em Brasília
    expect(a.dia).toBe(2);
    expect(a.hora).toBeCloseTo(10.5, 5);
  });

  it("dia útil no expediente: aberto", () => {
    expect(situacao(em("2026-12-15T13:00:00Z"))).toEqual({ aberto: true, texto: "Aberto agora · fecha às 18h" });
  });

  it("antes de abrir: abre hoje", () => {
    expect(situacao(em("2026-12-15T09:00:00Z")).texto).toBe("Fechado · abre hoje às 8h");
  });

  it("sexta à noite: abre amanhã (sábado)", () => {
    expect(situacao(em("2026-12-19T00:00:00Z")).texto).toBe("Fechado · abre amanhã às 8h");
  });

  it("sábado à tarde: abre na segunda", () => {
    expect(situacao(em("2026-12-19T18:00:00Z")).texto).toBe("Fechado · abre segunda às 8h");
  });
});
