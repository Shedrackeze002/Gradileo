import { expect, test } from '@playwright/test';
import { signInDemo, trackErrors } from './helpers';

test('a teacher filters a marked attempt to only the incorrect answers, and back to all', async ({ page }) => {
  const errors = trackErrors(page);
  await signInDemo(page, 'Teacher');
  await page.goto('/t/c/c_math10a/submissions/s_1');

  const tab = (name: RegExp) => page.getByRole('tab', { name });
  await expect(tab(/^All/)).toHaveAttribute('aria-selected', 'true');
  const rows = page.getByRole('button', { name: /^Q\d+/ });
  const total = await rows.count();
  const wrong = Number((await tab(/^Incorrect/).innerText()).replace(/\D/g, ''));
  const right = Number((await tab(/^Correct/).innerText()).replace(/\D/g, ''));
  expect(wrong).toBeGreaterThan(0);
  expect(wrong + right).toBe(total);

  await tab(/^Incorrect/).click();
  await expect(rows).toHaveCount(wrong);
  await expect(page.getByText(/^Correct$/)).toHaveCount(0);

  await tab(/^Correct/).click();
  await expect(rows).toHaveCount(right);

  await tab(/^All/).click();
  await expect(rows).toHaveCount(total);
  expect(errors).toEqual([]);
});
