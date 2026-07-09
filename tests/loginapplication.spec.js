
 import { test, expect} from '@playwright/test';
 import LoginPage from '../pages/loginpage';
 
 test('login page', async ({ page }) => {
  // the bridge between method file and this test file
  const loginPage = new LoginPage(page)
  
  // go to URL
  await page.goto('https://www.saucedemo.com/');

  // call out the method test and pass the arguements
  await loginPage.loginToApplication('standard_user', 'secret_sauce');

 });