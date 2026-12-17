import { describe, expect, it } from "vitest";
import { enderecoCompleto, site, whatsappLink } from "./site";

describe("contato", () => {
  it("monta o link do WhatsApp com a mensagem codificada", () => {
    const link = whatsappLink("Olá, Bruta! Quero orçar a suspensão a ar.");
    expect(link).toBe(
      `https://wa.me/${site.contato.whatsapp}?text=Ol%C3%A1%2C%20Bruta!%20Quero%20or%C3%A7ar%20a%20suspens%C3%A3o%20a%20ar.`,
    );
  });

  it("número do WhatsApp só tem dígitos e DDI 55", () => {
    expect(site.contato.whatsapp).toMatch(/^55\d{10,11}$/);
  });

  it("endereço completo inclui cidade e CEP", () => {
    expect(enderecoCompleto()).toContain("Palhoça");
    expect(enderecoCompleto()).toMatch(/\d{5}-\d{3}/);
  });
});
