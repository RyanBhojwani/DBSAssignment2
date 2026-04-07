import { test, expect } from '@playwright/test';

test.describe('Interview Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    // Add an interview via the home page
    await page.goto('/');
    await page.getByText('Add New Interview').click();
    await page.getByPlaceholder('e.g. Data Scientist').fill('SWE Intern');
    await page.getByPlaceholder('e.g. Jane Street').fill('Meta');
    await page.getByRole('button', { name: 'Add Interview' }).click();
    // Navigate to detail
    await page.getByRole('cell', { name: 'Meta' }).or(page.locator('p').filter({ hasText: 'Meta' })).first().click();
    await expect(page).toHaveURL(/\/interviews\/.+/);
  });

  test('shows all interview details', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'SWE Intern' })).toBeVisible();
    await expect(page.getByText('Meta')).toBeVisible();
    await expect(page.getByText('Interview Progress')).toBeVisible();
  });

  test('can edit an interview', async ({ page }) => {
    await page.getByRole('button', { name: 'Edit' }).click();
    await expect(page.getByRole('heading', { name: 'Edit Interview' })).toBeVisible();

    const titleInput = page.getByPlaceholder('e.g. Data Scientist');
    await titleInput.clear();
    await titleInput.fill('Senior SWE');
    await page.getByRole('button', { name: 'Update Interview' }).click();

    await expect(page.getByRole('heading', { name: 'Senior SWE' })).toBeVisible();
  });

  test('can delete an interview', async ({ page }) => {
    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByText('Are you sure')).toBeVisible();
    await page.getByRole('button', { name: 'Yes, delete' }).click();

    await expect(page).toHaveURL('/');
  });

  test('shows not found for invalid id', async ({ page }) => {
    await page.goto('/interviews/nonexistent-id');
    await expect(page.getByText('Interview Not Found')).toBeVisible();
  });
});
