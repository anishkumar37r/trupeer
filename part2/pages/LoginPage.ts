import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  private get emailInput() {
    return this.page.getByLabel(/email/i);
  }

  private get passwordInput() {
    return this.page.getByLabel(/password/i);
  }

  private get loginButton() {
    return this.page.getByRole('button', {
      name: /log\s*in|sign\s*in/i,
    });
  }

  async goto(): Promise<void> {
    await this.page.goto(
      'https://app.trupeer.ai/auth?tab=login',
      {
        waitUntil: 'domcontentloaded',
      }
    );
  }

  async login(email: string, password: string): Promise<void> {
    await expect(
      this.emailInput,
      'Login email field should be visible'
    ).toBeVisible();

    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);

    await this.loginButton.click();

    await expect(
      this.page,
      'User should be redirected to the Trupeer application after login'
    ).toHaveURL(/app\.trupeer\.ai/);
  }
}
