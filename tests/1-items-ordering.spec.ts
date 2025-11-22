import { test, expect } from "@playwright/test";

test.describe("Item/items", async () => {
  test("can be added to the cart", async ({ page }) => {
    await page.goto("https://coffee-cart.app/");
    await page.getByRole("link", { name: "Cart page" }).click();
    await expect(page.getByText("No coffee, go add some.")).toBeVisible();
    await page.getByRole("link", { name: "Menu page" }).click();
    await page.locator('div[data-test="Espresso"]').click();
    await page.getByRole("link", { name: "Cart page" }).click();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
    await expect(
      page.locator("div").filter({ hasText: /^Espresso$/ })
    ).toBeVisible();
  });

  test("can be removed from the cart", async ({ page }) => {
    await page.goto("https://coffee-cart.app/");
    await page.locator('div[data-test="Espresso"]').click();
    await page.locator('div[data-test="Espresso"]').click();
    await page.getByRole("link", { name: "Cart page" }).click();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
    await expect(
      page.locator("div").filter({ hasText: /^Espresso$/ })
    ).toBeVisible();
    await page.getByRole("button", { name: "Remove all Espresso" }).click();
    await expect(page.getByText("No coffee, go add some.")).toBeVisible;
    await expect(
      page.locator("div").filter({ hasText: /^Espresso$/ })
    ).toBeHidden();
  });

  test("can be added/deleted one by one and can be verified the updated total", async ({
    page,
  }) => {
    await page.goto("https://coffee-cart.app/");
    await page.locator('div[data-test="Espresso"]').click();
    await page.getByRole("link", { name: "Cart page" }).click();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
    await expect(
      page.locator("div").filter({ hasText: /^Espresso$/ })
    ).toBeVisible();
    await expect(page.getByText("$10.00 x 1", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Add one Espresso" }).click();
    await expect(page.getByText("$10.00 x 2", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Remove one Espresso" }).click();
    await expect(page.getByText("$10.00 x 1", { exact: true })).toBeVisible();
  });
});
