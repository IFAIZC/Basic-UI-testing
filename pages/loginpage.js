class LoginPage {
  constructor(page) {
    this.page = page;
    // Store Locators (THE WHAT)
    this.usernameInput = page.getByPlaceholder('Username'); 
    this.passwordInput = page.getByPlaceholder('Password');
    this.signInButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator("error-message-container error") 
  }

  async loginToApplication(user, pass) {
    // it links the locators to the test suites (THE HOW)
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.signInButton.click();
  }
}

export default LoginPage