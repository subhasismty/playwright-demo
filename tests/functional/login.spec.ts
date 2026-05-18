import { expect, test } from "@playwright/test";

test.describe("CURA Healthcare Service", async () => {
  test.beforeEach("Go to Login page", async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    const title = await page.title();
    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");
    await page.getByRole("link", { name: "Make Appointment" }).click();
  });

  test("Successful login with valid credentials", async ({ page }) => {
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(
      page.getByRole("heading", { name: "Make Appointment" }),
    ).toBeVisible();
    
  });

  test("Unsuccessful login with invalid credentials", async ({ page }) => {
    await page.getByLabel("Username").fill("ljkkkkvj");
    await page.getByLabel("Password").fill("cvkvkcjj");
    await page.getByRole("button", { name: "Login" }).click();
    // 😊😊😊😊😊await page.getByText('Login failed! Please ensure').click();
    await expect(page.getByText("Login failed! Please ensure")).toBeVisible();
  });

  test("Unsuccessful login with empty credentials", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "We Care About Your Health" })).toBeVisible();
    await page.getByRole("link", { name: "Make Appointment" }).click();
  });
});
