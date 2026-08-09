import { expect, type Locator, type Page } from '@playwright/test';

export class VideoEditorPage {
  readonly page: Page;

  private readonly scriptEditor: Locator;
  private readonly scriptText: Locator;
  private readonly modifyScriptButton: Locator;
  private readonly aiPrompt: Locator;
  private readonly rewriteScriptButton: Locator;
  private readonly keepChangesButton: Locator;
  private readonly aiAvatarButton: Locator;
  private readonly modifyLayoutButton: Locator;
  private readonly addLayoutButton: Locator;
  private readonly timeline: Locator;
  private readonly preview: Locator;
  private readonly scriptPanel: Locator;

  constructor(page: Page) {
    this.page = page;

    this.scriptEditor = this.page.locator("div[id='textarea-0']");

    this.scriptText = this.scriptEditor.locator(
      "span[data-slate-string='true']"
    );

    this.modifyScriptButton = this.page.locator(
      "div[class*='editVideoBar_editActions']"
    ).getByRole('button').nth(0);

    this.aiPrompt = this.page.getByRole('textbox', {
      name: /e\.g\., Make it more/i,
    });

    this.rewriteScriptButton = this.page.getByRole('button', {
      name: /rewrite script/i,
    });

    this.keepChangesButton = this.page.getByRole('button', {
      name: /keep changes/i,
    });

    this.aiAvatarButton = this.page.getByRole('button', {
      name: /AI Avatar/i,
    });

    this.modifyLayoutButton = this.page.getByRole('button', {
      name: /modify avatar layouts/i,
    });

    this.addLayoutButton = this.page.getByRole('button', {
      name: /add another layout/i,
    });

    this.timeline = this.page.locator(
      "//div[contains(@class,'rounded-lg') and contains(@class,'bg-white')]"
    );

    this.preview = this.page.locator(
      'div.h-full.max-w-full.flex.justify-center.items-center'
    );

    this.scriptPanel = this.page.locator(
      'div.editVideoBar_editAreaBodyScript__1j1cW'
    );
  }

  /*
   * Keep application-specific selectors in this class.
   * Prefer role/name/test-id selectors where available.
   */

  async expectLoaded(): Promise<void> {
    await expect(
      this.timeline,
      'Timeline should be visible in the video editor'
    ).toBeVisible({
      timeout: 60_000,
    });

    await expect(
      this.preview,
      'Video preview should be visible in the video editor'
    ).toBeVisible({
      timeout: 60_000,
    });

    await expect(
      this.scriptPanel,
      'Script panel should be visible in the video editor'
    ).toBeVisible({
      timeout: 60_000,
    });
  }

  async getScript(): Promise<string> {
    await expect(
      this.scriptText.first(),
      'Video script should contain visible text'
    ).toBeVisible({
      timeout: 60_000,
    });

    return ((await this.scriptText.allTextContents()).join(' '))
      .replace(/\s+/g, ' ')
      .trim();
  }

  async openModifyScript(): Promise<void> {
    await expect(
      this.modifyScriptButton,
      'Modify Script with AI button should be visible'
    ).toBeVisible({
      timeout: 30_000,
    });

    await this.modifyScriptButton.click();

    await expect(
      this.aiPrompt,
      'AI script prompt textbox should be visible'
    ).toBeVisible();
  }

  async submitScriptRewrite(prompt: string): Promise<void> {
    await this.aiPrompt.fill(prompt);

    await expect(
      this.rewriteScriptButton,
      'Rewrite Script button should be visible'
    ).toBeVisible();

    await this.rewriteScriptButton.click();
  }

  async keepScriptChanges(): Promise<void> {
    await expect(
      this.keepChangesButton,
      'Keep changes button should be visible after AI rewrite'
    ).toBeVisible({
      timeout: 60_000,
    });

    await this.keepChangesButton.click();

    await expect(
      this.scriptText.first(),
      'Updated script should remain visible after keeping changes'
    ).toBeVisible({
      timeout: 60_000,
    });
  }

  async rewriteScript(prompt: string): Promise<{
    before: string;
    after: string;
  }> {
    const before = await this.getScript();

    await this.openModifyScript();
    await this.submitScriptRewrite(prompt);
    await this.keepScriptChanges();

    const after = await this.getScript();

    return {
      before,
      after,
    };
  }

  async openAvatarLayouts(): Promise<void> {
    await expect(
      this.aiAvatarButton,
      'AI Avatar button should be visible'
    ).toBeVisible();

    await this.aiAvatarButton.click();

    await expect(
      this.modifyLayoutButton,
      'Modify avatar layouts option should be visible'
    ).toBeVisible();

    await this.modifyLayoutButton.click();
  }

  async addAvatarLayout(): Promise<void> {
    await expect(
      this.addLayoutButton,
      'Add another layout button should be visible'
    ).toBeVisible();

    await this.addLayoutButton.click();
  }

  async expectAvatarLayoutControls(): Promise<void> {
    await expect(
      this.modifyLayoutButton,
      'Avatar layout controls should be available'
    ).toBeVisible();
  }
}
