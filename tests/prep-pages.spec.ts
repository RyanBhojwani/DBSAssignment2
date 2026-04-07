import { test, expect } from '@playwright/test';

const prepPages = [
  { slug: 'data-science', title: 'Data Science Interview Prep' },
  { slug: 'quant', title: 'Quantitative Trading / Analyst Interview Prep' },
  { slug: 'ml', title: 'Machine Learning Interview Prep' },
  { slug: 'swe', title: 'Software Engineering Interview Prep' },
];

for (const { slug, title } of prepPages) {
  test.describe(`Prep Page: ${slug}`, () => {
    test(`loads with correct heading`, async ({ page }) => {
      await page.goto(`/prep/${slug}`);
      await expect(page.getByRole('heading', { name: title })).toBeVisible();
    });

    test('shows interview pipeline section', async ({ page }) => {
      await page.goto(`/prep/${slug}`);
      await expect(page.getByText('Typical Interview Pipeline')).toBeVisible();
    });

    test('shows key topics section', async ({ page }) => {
      await page.goto(`/prep/${slug}`);
      await expect(page.getByText('Key Topics to Study')).toBeVisible();
    });

    test('shows resources section', async ({ page }) => {
      await page.goto(`/prep/${slug}`);
      await expect(page.getByText('Recommended Resources')).toBeVisible();
    });

    test('has back to tracker link', async ({ page }) => {
      await page.goto(`/prep/${slug}`);
      await page.getByText('Back to Tracker').click();
      await expect(page).toHaveURL('/');
    });
  });
}
