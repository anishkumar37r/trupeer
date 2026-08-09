import { expect, type Page } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  private videoCard(videoName: string) {
    return this.page
      .getByRole('button', {
        name: new RegExp(videoName, 'i'),
      })
      .first();
  }

  async expectLoaded(): Promise<void> {
    await expect(
      this.page,
      'Dashboard should be displayed after login'
    ).toHaveURL(/app\.trupeer\.ai/);
  }

  async openVideo(videoName: string): Promise<void> {
    const card = this.videoCard(videoName);

    await expect(
      card,
      `Video "${videoName}" should be available on the dashboard`
    ).toBeVisible({
      timeout: 60_000,
    });

    await card.click();

    await expect(
      this.page,
      'Opening a video should navigate to the video editor'
    ).toHaveURL(/content\/.*\/video\/edit/, {
      timeout: 60_000,
    });
  }
}
