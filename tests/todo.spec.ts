import { test, expect } from '@playwright/test';

test('add two todo items and verify they appear', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
  await todoInput.fill('Buy groceries');
  await todoInput.press('Enter');

  await todoInput.fill('Walk the dog');
  await todoInput.press('Enter');

  await expect(page.getByRole('listitem').filter({ hasText: 'Buy groceries' })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: 'Walk the dog' })).toBeVisible();
});
