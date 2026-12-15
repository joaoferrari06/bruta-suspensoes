import { expect, test } from "@playwright/test";

test.describe("simulador", () => {
  test("troca de carro e leva o acerto para o WhatsApp", async ({ page }) => {
    await page.goto("/simulador");
    await page.getByRole("tab", { name: "Picape" }).click();
    await page.getByLabel("Modelo do carro").selectOption("hilux");
    await expect(page.locator(".sim__ficha")).toContainText("Toyota Hilux");
    // pneu de série da Hilux
    await expect(page.locator(".sim__leitura")).toContainText("265/65 R17");

    const href = await page.getByRole("link", { name: /Mandar esse acerto no WhatsApp/ }).getAttribute("href");
    expect(decodeURIComponent(href ?? "")).toContain("Carro: Toyota Hilux CD");
  });

  test("suspensão original mostra a altura de fábrica", async ({ page }) => {
    await page.goto("/simulador");
    await page.getByRole("tab", { name: "Hatch" }).click();
    await page.getByLabel("Modelo do carro").selectOption("gol-g5");
    await page.getByRole("tab", { name: "Original", exact: true }).first().click();
    // Gol G5: 16,3 cm de vão livre na ficha
    await expect(page.locator(".sim__leitura strong")).toHaveText(/1[56] cm/);
  });
});

test("serviços: grupo abre e item entra na ordem de serviço", async ({ page }) => {
  await page.goto("/servicos");
  const grupo = page.locator(".sanfona").first();
  await grupo.locator("button").first().click();
  const item = page.getByRole("button", { name: /Orçar \+/ }).first();
  await item.click();
  await expect(page.getByRole("button", { name: /Na ordem ✓/ }).first()).toBeVisible();
});
