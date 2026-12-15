import { describe, expect, it } from "vitest";
import { ROTAS } from "@/config/rotas";
import { metadadosDaPagina } from "./seo";

describe("SEO", () => {
  it.each(ROTAS.map((r) => [r.href] as const))("%s tem descrição, canonical e Open Graph", (href) => {
    const m = metadadosDaPagina(href);
    expect(typeof m.description).toBe("string");
    expect((m.description as string).length).toBeGreaterThan(50);
    expect(m.alternates?.canonical).toBe(href);
    expect(m.openGraph?.url).toBe(href);
  });

  it("descrições são únicas", () => {
    const d = ROTAS.map((r) => r.descricao);
    expect(new Set(d).size).toBe(d.length);
  });
});
