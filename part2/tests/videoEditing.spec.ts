import {
  test,
  expect,
  loginAndOpenVideo,
} from '../fixtures/test';

test.describe('Video editor', () => {
  test.beforeEach(async ({
    loginPage,
    dashboardPage,
  }) => {
    await loginAndOpenVideo(
      loginPage,
      dashboardPage
    );
  });

  test('existing video opens with key editor areas', async ({
    videoEditorPage,
  }) => {
    await videoEditorPage.expectLoaded();
  });

  test('Modify Script with AI updates the script', async ({
    videoEditorPage,
  }) => {
    const originalScript =
      await videoEditorPage.getScript();

    expect(
      originalScript,
      'Original video should have a non-empty transcript/script'
    ).not.toBe('');

    const result =
      await videoEditorPage.rewriteScript(
        'Make this script more concise without changing its core meaning.'
      );

    expect(
      result.after,
      'AI rewrite should return a non-empty script'
    ).not.toBe('');

    expect(
      result.after,
      'AI rewrite should modify the original script'
    ).not.toBe(result.before);
  });

  test('user can add an avatar layout', async ({
    videoEditorPage,
  }) => {
    await videoEditorPage.openAvatarLayouts();

    await videoEditorPage.expectAvatarLayoutControls();

    await videoEditorPage.addAvatarLayout();

    await videoEditorPage.expectAvatarLayoutControls();
  });
});
