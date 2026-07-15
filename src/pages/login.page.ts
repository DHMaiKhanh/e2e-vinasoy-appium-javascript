import BasePage from './base.page';

class LoginPage extends BasePage {
  get phoneInput(): string {
    return this.platformSelector(
      '~login_phone_input',
      '-ios predicate string:name == "login_phone_input"',
    );
  }

  get passwordInput(): string {
    return this.platformSelector(
      '~login_password_input',
      '-ios predicate string:name == "login_password_input"',
    );
  }

  get loginButton(): string {
    return this.platformSelector('~login_submit_button', '~login_submit_button');
  }

  get errorMessage(): string {
    return this.platformSelector('~login_error_message', '~login_error_message');
  }

  async login(phone: string, password: string): Promise<void> {
    await this.setValue(this.phoneInput, phone);
    await this.setValue(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    return this.getText(this.errorMessage);
  }
}

export default new LoginPage();
