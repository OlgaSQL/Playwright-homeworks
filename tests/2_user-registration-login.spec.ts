import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

const fakeName = faker.person.fullName();
const fakeEmail = faker.internet.email();
const password = "Pass";

test.describe("User", async () => {
  test("can be registered, log out and logged in again with correct credentials", async ({
    page,
  }) => {
    await page.goto("https://demo.learnwebdriverio.com/register");
    //register account
    await expect(page.getByRole("heading", { name: "Sign up" })).toBeVisible();
    await page.getByPlaceholder("Username").fill(fakeName);
    await page.getByPlaceholder("Email").fill(fakeEmail);
    await page.getByPlaceholder("Password").fill(password);
    await page.getByRole("button", { name: "Sign up" }).click();
    await expect(
      page.getByText("A place to share your knowledge.")
    ).toBeVisible();
    //log out
    await page.getByRole("link", { name: "Settings" }).click();
    await page
      .getByRole("button", { name: "Or click here to logout." })
      .click();
    await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();
    //log in with correct credentials
    await page.getByRole("link", { name: "Sign in" }).click();
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
    await page.getByPlaceholder("Email").fill(fakeEmail);
    await page.getByPlaceholder("Password").fill(password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(
      page.getByText("A place to share your knowledge.")
    ).toBeVisible();
    //log out
    await page.getByRole("link", { name: "Settings" }).click();
    await page
      .getByRole("button", { name: "Or click here to logout." })
      .click();
    await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();
  });

  test("cannot be logged in with wrong email", async ({ page }) => {
    const wrongEmail = "zeroMail@gmail.com";

    await page.goto("https://demo.learnwebdriverio.com/login");
    //try to log in with incorrect email
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
    await page.getByPlaceholder("Email").fill(wrongEmail);
    await page.getByPlaceholder("Password").fill(password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("email or password is invalid")).toBeVisible();
  });

  test("cannot be logged in with incorrect email", async ({ page }) => {
    const wrongPassword = "zeroPass";

    await page.goto("https://demo.learnwebdriverio.com/login");
    //try to log with incorrect password
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
    await page.getByPlaceholder("Email").fill(fakeEmail);
    await page.getByPlaceholder("Password").fill(wrongPassword);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("email or password is invalid")).toBeVisible();
  });

  test("cannot be logged with empty credentials", async ({ page }) => {
    await page.goto("https://demo.learnwebdriverio.com/login");
    //try to log with empty credentials
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("email can't be blank")).toBeVisible();
  });
});
