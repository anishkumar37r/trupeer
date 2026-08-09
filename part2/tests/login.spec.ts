import { test, expect } from '../fixtures/test';
import { env } from '../utils/env';

test.describe('Authentication', () => {
  test('user can log in and reach dashboard', async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.goto();

    await loginPage.login(
      env.email,
      env.password
    );

    await dashboardPage.expectLoaded();

    await expect(
      page,
      'Authenticated user should remain inside the Trupeer application'
    ).toHaveURL(/app\.trupeer\.ai/);
  });
});
