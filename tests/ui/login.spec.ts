import { test, expect } from '../../src/fixtures/baseFixture';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Login activity', () => {
  test('logs in with valid credentials', async ({ page }) => {
    await page.goto("https://demo.nopcommerce.com/");

    const loginPage = new LoginPage(page);
    await loginPage.login('admin@example.com', 'P@ssw0rd!');

    await expect(page.locator('#status')).toHaveText('Login successful');
    await expect(loginPage.usernameInput).toHaveValue('admin@example.com');
  });
});