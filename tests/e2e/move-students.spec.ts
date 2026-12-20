import { expect, test, type Page } from '@playwright/test';
import { signInDemo, trackErrors } from './helpers';

const shots = process.env.SHOTS_DIR;
async function shot(page: Page, name: string) {
  if (!shots) return;
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${shots}/${name}.png`, fullPage: false });
}

test('a teacher moves students into another class and brings one back to both', async ({ page }) => {
  const errors = trackErrors(page);
  await signInDemo(page, 'Teacher');
  const firstUrl = page.url().replace(/\/$/, '').replace(/\/t\/c\/([^/]+).*/, '/t/c/$1');
  const firstName = (await page.locator('h1').first().textContent())?.trim() ?? '';

  // A second class to move into.
  await page.goto('/t/new-class');
  await page.getByRole('tab', { name: 'Chemistry' }).click();
  await page.getByRole('button', { name: 'Create class' }).click();
  await page.waitForURL(/\/t\/c\/c_/);
  const secondUrl = page.url().replace(/\/t\/c\/([^/]+).*/, '/t/c/$1');

  // Pick two students on the first class's roster and move them.
  await page.goto(`${firstUrl}/students`);
  const rows = page.locator('tbody tr');
  await expect(rows.first()).toBeVisible();
  const total = await rows.count();
  expect(total).toBeGreaterThan(2);
  const names = [(await rows.nth(0).locator('td').nth(1).locator('.font-medium').textContent())!, (await rows.nth(1).locator('td').nth(1).locator('.font-medium').textContent())!];
  await page.getByLabel(`Select ${names[0]}`).check();
  await page.getByLabel(`Select ${names[1]}`).check();
  await expect(page.getByText('2 selected')).toBeVisible();
  await shot(page, 'select');
  await page.getByRole('button', { name: 'Move to another class' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Move 2 students' })).toBeDisabled();
  await dialog.getByLabel('New class', { exact: true }).selectOption({ label: 'Chemistry 7' });
  await expect(dialog.getByText('Their past work and grades stay in')).toBeVisible();
  await shot(page, 'move-dialog');
  await dialog.getByRole('button', { name: 'Move 2 students' }).click();
  await expect(page.getByText('2 students moved to Chemistry 7')).toBeVisible();
  await expect(rows).toHaveCount(total - 2);
  await expect(page.getByRole('link', { name: names[0] })).toHaveCount(0);

  // The new class has them; bring a third student over without taking them out of the first.
  await page.goto(`${secondUrl}/students`);
  await expect(page.locator('tbody tr')).toHaveCount(2);
  await page.getByRole('button', { name: 'Add students' }).first().click();
  const add = page.getByRole('dialog');
  await add.getByRole('tab', { name: 'From another class' }).click();
  await add.getByLabel('From class', { exact: true }).selectOption({ index: 1 });
  await expect(add.getByText('Already in Chemistry 7')).toHaveCount(0);
  const third = add.locator('li').filter({ has: page.getByRole('checkbox') }).first();
  const thirdName = (await third.locator('.font-medium').textContent())!;
  await third.getByRole('checkbox').check();
  await add.getByRole('radio', { name: /Add to both/ }).check();
  await shot(page, 'from-another-class');
  await add.getByRole('button', { name: 'Add 1 student to Chemistry 7' }).click();
  await expect(page.getByText('1 student added to Chemistry 7')).toBeVisible();
  await expect(page.locator('tbody tr')).toHaveCount(3);
  await page.goto(`${firstUrl}/students`);
  await expect(page.getByRole('link', { name: thirdName })).toHaveCount(1);
  expect(firstName.length).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});
