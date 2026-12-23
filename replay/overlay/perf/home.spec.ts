import { expect, test } from '@playwright/test';

test('home', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/');
    await expect(page.getByText('Workspace 12', { exact: true }).first()).toBeVisible();
  });
});
