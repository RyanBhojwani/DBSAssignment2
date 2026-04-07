import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('shows the interview tracker heading', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Interview Tracker' })).toBeVisible();
  });

  test('shows empty state when no interviews exist', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('No interviews tracked yet')).toBeVisible();
  });

  test('can open and close the add interview form', async ({ page }) => {
    await page.goto('/');
    await page.getByText('Add New Interview').click();
    await expect(page.getByText('Job Title *')).toBeVisible();
    await page.getByText('Add New Interview').click();
    await expect(page.getByText('Job Title *')).not.toBeVisible();
  });

  test('can add a new interview', async ({ page }) => {
    await page.goto('/');
    await page.getByText('Add New Interview').click();

    await page.getByPlaceholder('e.g. Data Scientist').fill('ML Engineer');
    await page.getByPlaceholder('e.g. Jane Street').fill('Google');

    await page.getByRole('button', { name: 'Add Interview' }).click();

    await expect(page.getByRole('cell', { name: 'Google' }).or(page.locator('p').filter({ hasText: 'Google' })).first()).toBeVisible();
    await expect(page.getByRole('cell', { name: 'ML Engineer' }).or(page.locator('p').filter({ hasText: 'ML Engineer' })).first()).toBeVisible();
  });

  test('shows validation errors for empty required fields', async ({ page }) => {
    await page.goto('/');
    await page.getByText('Add New Interview').click();
    await page.getByRole('button', { name: 'Add Interview' }).click();

    await expect(page.getByText('Job title is required')).toBeVisible();
    await expect(page.getByText('Company is required')).toBeVisible();
  });

  test('can click an interview to navigate to detail page', async ({ page }) => {
    await page.goto('/');
    // Add an interview first
    await page.getByText('Add New Interview').click();
    await page.getByPlaceholder('e.g. Data Scientist').fill('Quant Researcher');
    await page.getByPlaceholder('e.g. Jane Street').fill('Citadel');
    await page.getByRole('button', { name: 'Add Interview' }).click();

    // Click the interview row/card
    await page.getByRole('cell', { name: 'Citadel' }).or(page.locator('p').filter({ hasText: 'Citadel' })).first().click();

    await expect(page).toHaveURL(/\/interviews\/.+/);
    await expect(page.getByText('Quant Researcher')).toBeVisible();
  });
});
