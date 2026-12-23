import { expect, test } from '@playwright/test';

test('thread', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/workspace/workspace-1/t/thread-1');
    await expect(page.getByText('Question 30', { exact: false }).first()).toBeVisible();
  });
});
