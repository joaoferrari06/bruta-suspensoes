import { expect, test } from "@playwright/test";

test("serviços: grupo abre e item entra na ordem de serviço", async ({ page }) => {
  await page.goto("/servicos");
  const grupo = page.locator(".sanfona").first();
  await grupo.locator("button").first().click();
  const item = page.getByRole("button", { name: /Orçar \+/ }).first();
  await item.click();
  await expect(page.getByRole("button", { name: /Na ordem ✓/ }).first()).toBeVisible();
});

test("produtos: item entra na consulta e vai para o WhatsApp", async ({ page }) => {
  await page.goto("/produtos");
  await page.getByRole("tab", { name: /Kits de suspensão/ }).click();
  await page
    .getByRole("button", { name: /Consultar \+/ })
    .first()
    .click();
  await expect(page.getByRole("button", { name: /Na consulta ✓/ })).toBeVisible();
  const link = page.locator("#consulta a.btn");
  await expect(link).toHaveAttribute("href", /Kit%20suspens%C3%A3o%20fixa/);
});
