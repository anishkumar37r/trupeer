import { test, expect } from '@playwright/test';

test.setTimeout(120000);

test.use({
  viewport: { width: 1920, height: 1080 },
  launchOptions: {
    args: ['--start-fullscreen'],
  },
});

test('test', async ({ page }) => {


await page.goto('https://app.trupeer.ai/auth?tab=login', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('#email')).toBeVisible();
  await page.locator('#email').fill('anishkumarrakr@gmail.com');
  await page.locator('#password').fill('123');
  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/app\.trupeer\.ai/);

  console.log('Login is successful and Dashboard page is visible');



  const pivotCard = page.getByRole('button', { name: /Creating Pivot Tables in/i }).first();
  await expect(pivotCard).toBeVisible({ timeout: 60000 });
  await pivotCard.click();
  await page.waitForURL(/content\/.*\/video\/edit/, { timeout: 60000 });

  const timeLine = page.locator("//div[@class='w-full h-max flex-shrink-0 rounded-lg flex-col items-center bg-white']");
  const scriptArea = page.locator('div.editVideoBar_editAreaBodyScript__1j1cW');
  const previewArea = page.locator('div.h-full.max-w-full.flex.justify-center.items-center');

  if (await timeLine.isVisible()) {
    console.log('Timeline is visible');
  }

  if (await scriptArea.isVisible()) {
    console.log('Script Area is visible');
  }

  if (await previewArea.isVisible()) {
    console.log('Preview Area is visible');
  }



  const beforeEditLocator = page.locator("div[id='textarea-0'] div span[data-slate-string='true']").first();
  await expect(beforeEditLocator).toBeVisible({ timeout: 60000 });
  const beforeEdit = await beforeEditLocator.textContent();
  console.log('Before Edit:', beforeEdit);
  await page.locator("//div[contains(@class,'editVideoBar_editActions__LfK9K')]//div[2]//button[1]//*[name()='svg']").click();
  await page.getByRole('textbox', { name: 'e.g., Make it more' }).click();
  await page.getByRole('textbox', { name: 'e.g., Make it more' }).fill('Streamline this script without changing its intent');
  await page.getByRole('button', { name: 'Rewrite Script' }).click();
  await page.getByRole('button', { name: 'Keep changes' }).click();
  const afterEdit = await page.locator("div[id='textarea-0'] div span[data-slate-string='true']").textContent();
  console.log('After Edit:', afterEdit);


  if (beforeEdit === afterEdit) {
    throw new Error('Script was not modified');
  }





  await page.getByRole('button', { name: 'AI Avatar' }).click();
  const modifyLayout = page.getByRole('button', { name: 'Modify avatar layouts' });
  await modifyLayout.click();
  const addLayout = page.getByRole('button', { name: 'Add another layout' });
  const avatar = page.locator('div').filter({ hasText: 'Avatar' }).first();

  if (await addLayout.isVisible()) {
    await addLayout.click();
  }
  else {  
    console.log('Add another layout button is not visible');
    await avatar .press('Delete');
    await modifyLayout.click();
    await addLayout.click();
  }

  if (await avatar.isVisible()) {
    console.log('Avatar is visible');

  }

});