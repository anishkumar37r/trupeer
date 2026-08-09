import {
  test as base,
  expect,
} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { VideoEditorPage } from '../pages/VideoEditorPage';
import { env } from '../utils/env';

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  videoEditorPage: VideoEditorPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  videoEditorPage: async ({ page }, use) => {
    await use(new VideoEditorPage(page));
  },
});

export { expect };

export async function loginAndOpenVideo(
  loginPage: LoginPage,
  dashboardPage: DashboardPage
): Promise<void> {
  await loginPage.goto();

  await loginPage.login(
    env.email,
    env.password
  );

  await dashboardPage.expectLoaded();

  await dashboardPage.openVideo(env.videoName);
}
