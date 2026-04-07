import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('navbar is visible on all pages', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Interview Tracker' })).toBeVisible();

    await page.goto('/prep/data-science');
    await expect(page.getByRole('link', { name: 'Interview Tracker' })).toBeVisible();
  });

  test('can navigate to home via logo', async ({ page }) => {
    await page.goto('/prep/swe');
    await page.getByRole('link', { name: 'Interview Tracker' }).click();
    await expect(page).toHaveURL('/');
  });

  test('prep guides dropdown shows all options', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Prep Guides/ }).click();

    await expect(page.getByRole('link', { name: 'Data Science' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Quant' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'ML' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'SWE' })).toBeVisible();
  });

  test('can navigate between prep pages via other guides links', async ({ page }) => {
    await page.goto('/prep/data-science');
    await page.getByRole('link', { name: 'SWE' }).click();
    await expect(page).toHaveURL('/prep/swe');
  });
});
