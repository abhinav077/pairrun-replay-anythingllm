import { expect, test } from '@playwright/test';

test('workspace', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/workspace/workspace-1');
    await expect(page.getByText('Question 60', { exact: false }).first()).toBeVisible();
  });
});
