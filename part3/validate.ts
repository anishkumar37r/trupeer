import { chromium } from '@playwright/test';
import 'dotenv/config';

import { LoginPage } from '../part2/pages/LoginPage';
import { DashboardPage } from '../part2/pages/DashboardPage';
import { VideoEditorPage } from '../part2/pages/VideoEditorPage';

import { env } from '../part2/utils/env';
import { judgeRewrite } from './gemini-judges';

type PromptCase = {
  name: string;
  prompt: string;
};

const promptCases: PromptCase[] = [
  {
    name: 'Professional',
    prompt:
      'Make this script more professional while preserving its core meaning.',
  },

  {
    name: 'Concise',
    prompt:
      'Make this script more concise without removing important information.',
  },

  {
    name: 'Call to Action',
    prompt:
      'Add a clear call to action at the end of the script.',
  },

  {
    name: 'Spanish',
    prompt:
      'Translate this script to Spanish while preserving its meaning.',
  },
];

async function main(): Promise<void> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      'GEMINI_API_KEY is required to run Part 3'
    );
  }

  const browser = await chromium.launch({
    headless: process.env.HEADLESS !== 'false',
  });

  const context = await browser.newContext({
    viewport: {
      width: 1920,
      height: 1080,
    },
  });

  const page = await context.newPage();

  try {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const editorPage = new VideoEditorPage(page);

    console.log('\n=== Trupeer AI-Augmented Test ===\n');

    await loginPage.goto();

    await loginPage.login(
      env.email,
      env.password
    );

    await dashboardPage.openVideo(
      env.videoName
    );

    await editorPage.expectLoaded();

    const originalScript =
      await editorPage.getScript();

    console.log(
      `Original script length: ${originalScript.length} characters`
    );

    const results = [];

    for (const testCase of promptCases) {
      console.log(
        `\nRunning: ${testCase.name}`
      );

      /*
       * Re-read the current script before every iteration.
       *
       * In a production-quality implementation you may instead
       * reset/reload the original video between cases so every
       * prompt is evaluated against exactly the same baseline.
       */
      const currentScript =
        await editorPage.getScript();

      const result =
        await editorPage.rewriteScript(
          testCase.prompt
        );

      const judge =
        await judgeRewrite({
          originalScript:
            currentScript,
          userPrompt:
            testCase.prompt,
          modifiedScript:
            result.after,
        });

      results.push({
        prompt: testCase.name,
        validation: judge,
      });

      console.log(
        `Result: ${
          judge.overall_pass
            ? 'PASS'
            : 'FAIL'
        }`
      );

      console.log(
        `Confidence: ${(
          judge.overall_confidence * 100
        ).toFixed(1)}%`
      );

      console.log(
        `Summary: ${judge.summary}`
      );

      /*
       * Reload editor before the next independent case.
       *
       * If the product persists changes immediately, a dedicated
       * test video or reset API would be preferable.
       */
      await page.reload({
        waitUntil: 'domcontentloaded',
      });

      await editorPage.expectLoaded();
    }

    printSummary(results);
  } finally {
    await browser.close();
  }
}

function printSummary(
  results: Array<{
    prompt: string;
    validation: {
      overall_pass: boolean;
      overall_confidence: number;
      summary: string;
    };
  }>
): void {
  console.log('\n==============================');
  console.log('AI VALIDATION SUMMARY');
  console.log('==============================');

  let passed = 0;

  for (const result of results) {
    if (result.validation.overall_pass) {
      passed++;
    }

    console.log(
      `\n${result.prompt}: ${
        result.validation.overall_pass
          ? 'PASS'
          : 'FAIL'
      }`
    );

    console.log(
      `Confidence: ${(
        result.validation.overall_confidence * 100
      ).toFixed(1)}%`
    );

    console.log(
      result.validation.summary
    );
  }

  const score =
    results.length === 0
      ? 0
      : (passed / results.length) * 100;

  console.log(
    `\nOverall score: ${score.toFixed(1)}%`
  );

  console.log(
    `Passed: ${passed}/${results.length}`
  );
}

main().catch((error) => {
  console.error('\nPart 3 failed:\n');
  console.error(error);
  process.exit(1);
});
