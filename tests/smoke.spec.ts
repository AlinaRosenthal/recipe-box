import { test, expect } from "@playwright/test";

test.describe("Smoke test — основной пользовательский сценарий", () => {
  test("вход → фильтрация → просмотр рецепта → масштабирование → редактирование → сохранение", async ({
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
    await expect(page.getByRole("heading", { name: "Рецепты" })).toBeVisible();

    await page.getByRole("checkbox", { name: /курица/i }).check();
    await page.getByRole("checkbox", { name: /рис/i }).check();
    await page.waitForTimeout(500);

    const plovLink = page.getByRole("link", { name: /Плов/i });
    await plovLink.waitFor({ state: "visible" });
    await plovLink.click();

    await expect(page).toHaveURL(/\/recipe\/seed-plov$/);
    await expect(page.getByRole("heading", { name: /Плов/i })).toBeVisible();

    await page.getByRole("button", { name: /больше порций/i }).click();
    await page.getByRole("button", { name: /больше порций/i }).click();
    await page.waitForTimeout(500);

    const recipeHeading = page.getByRole("heading", { name: /Плов/i });
    await expect(recipeHeading).toBeVisible();

    const table = page.getByRole("table");
    await expect(table).toBeVisible();
    const tableText = await table.textContent();
    expect(tableText).toContain("600");
    expect(tableText).toContain("900");

    const editLink = page.getByRole("link", { name: /редактировать/i });
    await editLink.waitFor({ state: "visible" });
    await editLink.click();

    await expect(page).toHaveURL(/\/recipe\/seed-plov\/edit$/);

    const titleInput = page.getByRole("textbox", { name: "Название", exact: true });
    await titleInput.fill("Плов домашний");
    await page.getByRole("button", { name: /сохранить/i }).click();

    await expect(page).toHaveURL(/\/recipe\/seed-plov$/);
    await expect(page.getByRole("heading", { name: /Плов домашний/i })).toBeVisible();

    await expect(page.getByText(/Вы: Тест/i)).toBeVisible();
  });
});
