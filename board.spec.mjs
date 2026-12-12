import {test, expect} from '@playwright/test';
test('add one', async ({page}) => {
  await page.goto('/');
  const button = page.getByRole('button');
  await button.click();
  await expect(button).toHaveText('2');
});
