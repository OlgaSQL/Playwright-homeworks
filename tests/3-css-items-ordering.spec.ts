import { test, expect } from "@playwright/test";

test.describe("Item/items", async () => {
  test("can be removed from the cart", async ({ page }) => {
    await page.goto("https://coffee-cart.app/");
    await page.locator('[data-test="Espresso"]').click();
    await page.locator('[data-test="Espresso"]').click();
    await page.locator('[aria-label="Cart page"]').click();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
    await expect(
      page.locator("div").filter({ hasText: /^Espresso$/ })
    ).toBeVisible();
    await page.locator(".delete").click();
    await expect(
      page.locator("p").filter({ hasText: /^No coffee, go add some.$/ })
    ).toBeVisible();
    await expect(
      page.locator("div").filter({ hasText: /^Espresso$/ })
    ).toBeHidden();
  });
});
