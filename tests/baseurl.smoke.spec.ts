import { test, expect } from '@playwright/test';

test('baseURL works', async ({ page }) => {
  const expected = new URL(process.env.BASE_URL ?? 'http://localhost:3000');

  await page.goto('/'); // должен открыть BASE_URL + '/'
  const current = new URL(page.url());

  expect(current.origin).toBe(expected.origin);
  await page.pause()
});