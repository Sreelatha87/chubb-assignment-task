class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel(/password/i);
    this.submitButton = page.getByRole('button', { name: 'Log In' });
    this.alert = page.getByRole('alert');
  }

  async open() {
    await this.page.goto('/login');
  }

  async login(credentials) {
    await this.emailInput.fill(credentials.email);
    await this.passwordInput.fill(credentials.password);
    await this.submitButton.click();
  }
}

export { LoginPage };
