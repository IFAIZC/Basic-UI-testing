// @ts-check
import { test, expect} from '@playwright/test';

test('check contact page', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // login tests
  await page.getByRole('textbox', {name: "Username"}).fill("Admin")
  await page.getByRole('textbox', {name: "Password"}).fill("admin123")
  await page.getByRole('button', {name: "Login"}).click()

  // verify user on the dashboard page upon logging in, else it will fail
  await expect(page).toHaveURL(/dashboard/) //to verify user is on their dashboard

  // Log out tests
  await page.getByAltText("profile picture").first().click()
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  // verify user is on the login page , upon logging out.
  await expect(page).toHaveURL(/login/)
});
