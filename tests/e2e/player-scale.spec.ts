import { expect, test, type Page } from '@playwright/test';
import { expectNoHorizontalScroll, signInDemo, signOut, trackErrors } from './helpers';

/** The teacher publishes a quiz and the student opens it, so the page is on the question screen. */
async function openQuiz(page: Page) {
  const title = `Size check ${Date.now() % 100000}`;
  await signInDemo(page, 'Teacher');
  await page.goto('/t/c/c_math10a/assignments/new?type=quiz&lesson=m10c-1-1');
  await page.getByLabel('Title').fill(title);
  await page.getByRole('button', { name: 'Publish & notify students' }).click();
  await page.waitForURL(/\/assignments\/a_/);
  const assignmentId = page.url().match(/\/assignments\/(a_[^/?#]+)/)![1];
  await signOut(page);
  await signInDemo(page, 'Student');
  await page.goto(`/s/work/${assignmentId}`);
  await page.getByRole('button', { name: /^Start/ }).click();
  await page.waitForURL(/\/take$/);
  await expect(page.getByRole('button', { name: /Save & next/ })).toBeVisible();
}

const rootPx = (page: Page) => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
const width = (page: Page, sel: string) => page.locator(sel).first().evaluate((el) => el.getBoundingClientRect().width);

test('the question screen grows on a large display and returns to normal size on leaving', async ({ page }) => {
  const errors = trackErrors(page);
  await openQuiz(page);

  // A laptop-sized window keeps the normal size.
  expect(await rootPx(page)).toBe(16);
  const laptopCard = await width(page, 'main .card');

  // A wide 1440p monitor: bigger text, a wider column, and every question number on show.
  await page.setViewportSize({ width: 2560, height: 1440 });
  expect(await rootPx(page)).toBeGreaterThan(20);
  expect(await width(page, 'main .card')).toBeGreaterThan(laptopCard * 1.4);
  const strip = page.getByRole('button', { name: 'Question 1', exact: true }).locator('..');
  expect(await strip.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await expectNoHorizontalScroll(page);

  // Leaving the quiz puts the rest of the app back to its usual size.
  await page.getByRole('button', { name: 'Save and exit' }).click();
  await page.waitForURL(/\/s\/work\/a_[^/]+$/);
  await expect.poll(() => rootPx(page)).toBe(16);
  expect(errors).toEqual([]);
});
