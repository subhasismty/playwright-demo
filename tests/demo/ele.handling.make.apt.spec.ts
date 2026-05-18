import { expect, test } from "@playwright/test";

test.describe("CURA Healthcare Service", async () => {
  test.beforeEach("Login with valid credentials", async ({ page }) => {
    // 1. Launch the application and verify the title and heading
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await page.locator("h1").click();
    await expect(page.locator("h1")).toContainText("CURA Healthcare Service");
    await expect(page).toHaveTitle("CURA Healthcare Service");

    // 2. Click on "Make Appointment" and verify the login page
    await page.getByRole("link", { name: "Make Appointment" }).click();
    // await page.getByRole('link', { name: 'Make Appointment' }).hover();
    // await page.getByRole('link', { name: 'Make Appointment' }).press('Enter', {delay: 10_000});
    //await page.getByRole('link', { name: 'Make Appointment' }).dblclick({button: 'right'});
    await expect(page.locator("h2")).toContainText("Login");
    await page.getByRole("heading", { name: "Login" }).click();
    await expect(page.locator("#login")).toContainText(
      "Please login to make appointment.",
    );

    // 3. Fill in valid credentials and log in
    await page.getByLabel("Username").click();
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").click();
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login" }).click();
  });

  test("Should display appointment confirmation after successful booking", async ({
    page,
  }) => {
    await page.getByRole("heading", { name: "Make Appointment" }).click();
    await expect(page.locator("h2")).toContainText("Make Appointment");
    //    await page.getByLabel('Facility').selectOption('Seoul CURA Healthcare Center');
    //    await page.getByLabel('Facility').selectOption({label: 'Seoul CURA Healthcare Center'});
    await page.getByLabel("Facility").selectOption({ index: 2 });
    let options = await page
      .getByLabel("Facility")
      .locator("option")
      .allTextContents();
    console.log(options);
    console.log(typeof options);
    console.log(options.length);
    console.log(options[0]);
     let facilityOptions = page.getByLabel("Facility").locator("option");
     await expect(facilityOptions).toHaveCount(3);
    //  console.log(await facilityOptions.selectText());
     console.log(typeof facilityOptions);
     console.log(await facilityOptions.nth(2).textContent());

     for (let i = 0; i < await facilityOptions.count(); i++) {
        console.log(await facilityOptions.nth(i).textContent());
     }
     let facilityValues = await page.getByLabel("Facility").all();
     console.log(facilityValues);
     facilityValues.forEach(async (option) => {
        console.log(await option.textContent());
     });


    await page.getByText("Apply for hospital readmission").click();
    await page.getByRole("radio", { name: "Medicaid" }).check();
    await page.locator("span").click();
    await page.getByRole("cell", { name: "16" }).click();
    await page
      .getByRole("textbox", { name: "Comment" })
      .fill("Appointment for health issues");
    await page.getByRole("button", { name: "Book Appointment" }).click();
    await page
      .getByRole("heading", { name: "Appointment Confirmation" })
      .click();
    await expect(
      page.getByRole("heading", { name: "Appointment Confirmation" }),
    ).toBeVisible();
    await expect(page.locator("h2")).toContainText("Appointment Confirmation");
  });
});
