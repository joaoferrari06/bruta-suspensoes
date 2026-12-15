import { expect, test } from "@playwright/test";

const PAGINAS = [
  { caminho: "/", h1: /Suspensão fixa, a ar e rosca/ },
  { caminho: "/servicos", h1: /Serviços/ },
  { caminho: "/simulador", h1: /Simulador/ },
  { caminho: "/projetos", h1: /Projetos/ },
  { caminho: "/eventos", h1: /Eventos/ },
  { caminho: "/sobre", h1: /Sobre a Bruta/ },
  { caminho: "/contato", h1: /Contato/ },
  { caminho: "/privacidade", h1: /privacidade/i },
];

for (const p of PAGINAS) {
  test(`${p.caminho} abre sem erros`, async ({ page }) => {
    const erros: string[] = [];
    page.on("pageerror", (e) => erros.push(e.message));
    const resp = await page.goto(p.caminho);
    expect(resp?.status()).toBe(200);
    await expect(page.locator("h1").first()).toHaveText(p.h1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
    expect(erros).toEqual([]);
  });
}

test("endereço inexistente mostra a página 404", async ({ page }) => {
  const resp = await page.goto("/nao-existe");
  expect(resp?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Essa página não existe" })).toBeVisible();
});

test("botão do WhatsApp aponta para o número da oficina", async ({ page }) => {
  await page.goto("/");
  const link = page.locator('a[href^="https://wa.me/5548999597920"]').first();
  await expect(link).toHaveAttribute("href", /text=/);
});
