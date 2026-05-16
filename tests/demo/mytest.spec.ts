import {expect, test} from '@playwright/test';

test.describe('CURA Healthcare Service', async () => {

test('Load homepage with correct title', async ({page}) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    const title = await page.title();
    await expect(page).toHaveTitle('CURA Healthcare Service');
    await expect(page.locator('h1')).toHaveText('CURA Healthcare Service');
})
test('Successful login with valid credentials', async ({page}) => {

});

test('Unsuccessful login with invalid credentials', async ({page}) => {
await page.goto('https://katalon-demo-cura.herokuapp.com/');
await page.getByRole('link', { name: 'Make Appointment' }).click();
await expect(page.locator('h2')).toContainText('Login');
// await page.getByRole('textbox', { name: 'Username' }).first().click();
await expect(page.getByRole('textbox', { name: 'Username' }).first()).toBeVisible();
await page.getByRole('textbox', { name: 'Username' }).first().click();
// await expect(page.getByRole('textbox', { name: 'Username' }).first()).toHaveValue('John Doe');
await page.getByRole('textbox', { name: 'Username' }).first().click();
await page.getByRole('textbox', { name: 'Password' }).first().click();
await expect(page.getByRole('textbox', { name: 'Password' }).first()).toBeVisible();
await expect(page.getByLabel('Username')).toBeVisible();
await expect(page.getByLabel('Password')).toBeVisible();
// await page.goto('https://katalon-demo-cura.herokuapp.com/');
// await page.getByRole('link', { name: 'Make Appointment' }).click();
await page.getByLabel('Username').click();
await page.getByLabel('Username').fill('ljkkkkvj');
await page.getByRole('button', { name: 'Login' }).click();
await page.getByLabel('Password').click();
await page.getByLabel('Password').fill('cvkvkcjj');
await page.getByText('Login failed! Please ensure').click();
await expect(page.getByText('Login failed! Please ensure')).toBeVisible();
});
});