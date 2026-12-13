import { test, expect } from "@playwright/test";

test.describe("Smoke test — сохранение рецептов после перезагрузки", () => {
  test("создание нового рецепта, сохранение и проверка после перезагрузки", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(2000);

    const nameInput = page.getByRole("textbox", { name: /имя/i }).first();
    await nameInput.waitFor({ state: "visible" });
    await nameInput.fill("Тест");
    await page.getByRole("textbox", { name: /пароль/i }).first().fill("password");
    await page.getByRole("button", { name: /войти/i }).click();

    await page.waitForURL("/");

    const addLink = page.getByRole("link", { name: /добавить рецепт/i }).first();
    await addLink.waitFor({ state: "visible" });
    await addLink.click();

    await expect(page).toHaveURL("/add");

    const titleInput = page.getByRole("textbox", { name: "Название", exact: true });
    await titleInput.fill("Тост с авокадо");
    await page.getByRole("spinbutton", { name: /порции/i }).fill("2");

    const qtyInput = page.getByRole("textbox", { name: /количество/i }).first();
    await qtyInput.waitFor({ state: "visible" });
    await qtyInput.fill("2");

    const unitField = page.getByRole("combobox", { name: /единица/i }).first();
    await unitField.click();
    await page.getByRole("option", { name: /шт/i }).click();

    await page.getByRole("textbox", { name: /название ингредиента/i }).first().fill("хлеб");

    const textarea = page.locator("textarea").first();
    await textarea.waitFor({ state: "visible" });
    await textarea.fill("Поджарить хлеб");

    await page.getByRole("button", { name: /сохранить/i }).click();

    await expect(page).toHaveURL(/\/recipe\//);
    await expect(page.getByRole("heading", { name: /Тост с авокадо/i })).toBeVisible();

    const table = page.getByRole("table");
    await expect(table).toBeVisible();
    const tableText = await table.textContent();
    expect(tableText).toContain("2");
    expect(tableText).toContain("шт");
    expect(tableText).toContain("хлеб");

    await page.reload();
    await expect(page.getByRole("heading", { name: /Тост с авокадо/i })).toBeVisible();

    const tableTextAfter = await table.textContent();
    expect(tableTextAfter).toContain("2");
    expect(tableTextAfter).toContain("шт");
    expect(tableTextAfter).toContain("хлеб");
  });
});
