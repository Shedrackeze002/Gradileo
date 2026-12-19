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

  // A tablet-sized window keeps the normal size.
  await page.setViewportSize({ width: 820, height: 1180 });
  expect(await rootPx(page)).toBe(16);
  const tabletCard = await width(page, 'main .card');

  // A laptop, or a monitor at 125% to 150% Windows scaling, already grows.
  await page.setViewportSize({ width: 1355, height: 1325 });
  expect(await rootPx(page)).toBeGreaterThan(19);

  // A wide 1440p monitor: bigger text, a wider column, and every question number on show.
  await page.setViewportSize({ width: 2560, height: 1440 });
  expect(await rootPx(page)).toBeGreaterThan(30);
  expect(await width(page, 'main .card')).toBeGreaterThan(tabletCard * 1.4);
  const strip = page.getByRole('button', { name: 'Question 1', exact: true }).locator('..');
  expect(await strip.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await expectNoHorizontalScroll(page);

  // A 4K monitor at 100%, or a browser zoomed out on a large screen, is wider than the old 32px
  // limit could follow: the column still fills the window instead of shrinking to the middle.
  await page.setViewportSize({ width: 3840, height: 2160 });
  expect(await rootPx(page)).toBeGreaterThan(40);
  expect(await width(page, 'main .card')).toBeGreaterThan(3840 * 0.85);
  await expectNoHorizontalScroll(page);

  // A short, wide window (a laptop with a docked taskbar, a browser not maximised) fills the width too.
  await page.setViewportSize({ width: 1920, height: 700 });
  expect(await width(page, 'main .card')).toBeGreaterThan(1920 * 0.85);

  // Leaving the quiz puts the rest of the app back to its usual size.
  await page.getByRole('button', { name: 'Save and exit' }).click();
  await page.waitForURL(/\/s\/work\/a_[^/]+$/);
  await expect.poll(() => rootPx(page)).toBe(16);
  expect(errors).toEqual([]);
});
