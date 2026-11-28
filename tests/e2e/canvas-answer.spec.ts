import { expect, test, type Page } from '@playwright/test';
import { signInDemo, signOut, trackErrors } from './helpers';

/** Draws a short zig-zag across the answer canvas with the mouse. */
async function draw(page: Page) {
  const box = (await page.getByRole('img', { name: 'Answer canvas, page 1' }).boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.3);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(box.x + box.width * (0.2 + i * 0.04), box.y + box.height * (i % 2 ? 0.5 : 0.3), { steps: 3 });
  await page.mouse.up();
}

const storedSubmission = (page: Page, assignmentId: string) =>
  page.evaluate((id) => {
    const db = JSON.parse(localStorage.getItem('educore-demo-db-v1')!);
    return db.submissions.find((s: { assignmentId: string }) => s.assignmentId === id) as { id: string; status: string; responses: Record<number, { answers: string[]; canvas?: string }> } | undefined;
  }, assignmentId);

test('a student solves a written question on the canvas, and the teacher sees the working and grades it', async ({ page }) => {
  const errors = trackErrors(page);
  const title = `Meeting days ${Date.now() % 100000}`;

  // The teacher sets homework with one written question.
  await signInDemo(page, 'Teacher');
  await page.goto('/t/c/c_math10a/assignments/new?type=homework');
  await page.getByLabel('Title').fill(title);
  await page.getByRole('button', { name: 'Written', exact: true }).click();
  await page.getByPlaceholder(/Explain why/).fill('Three groups meet every $4$, $6$ and $10$ days. If they all meet today, after how many days will they next meet together? Show your method.');
  await page.getByRole('button', { name: 'Publish & notify students' }).click();
  await page.waitForURL(/\/assignments\/a_/);
  const assignmentId = page.url().split('/assignments/')[1];
  await signOut(page);

  // The student works it out on the canvas and adds a typed sentence.
  await signInDemo(page, 'Student');
  await page.goto(`/s/work/${assignmentId}`);
  await page.getByRole('button', { name: /^Start/ }).click();
  await page.waitForURL(/\/take$/);
  await expect(page.getByRole('tab', { name: 'Solve on the canvas' })).toHaveAttribute('aria-selected', 'true');
  // A resting palm must not select the question text on an iPad: the page is locked on the canvas tab.
  await expect(page.locator('html')).toHaveClass(/ink-lock/);
  await page.getByRole('radio', { name: 'Lined paper' }).click();
  await draw(page);
  await expect(page.getByRole('button', { name: 'Undo (Ctrl+Z)' })).toBeEnabled();
  await page.getByRole('button', { name: 'Full screen' }).click();
  await expect(page.getByRole('dialog', { name: 'Answer canvas' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Answer canvas' })).toBeHidden();
  await page.getByRole('tab', { name: 'Type' }).click();
  await expect(page.locator('html')).not.toHaveClass(/ink-lock/);
  await page.getByLabel('Typed answer').fill('They meet again after 60 days.');
  await expect(page.getByText('Your working on the canvas is kept too. Your teacher sees both.')).toBeVisible();

  // The working is saved with the attempt as compact text.
  await expect.poll(async () => (await storedSubmission(page, assignmentId))?.responses[0]?.canvas ?? '').toMatch(/^l;pk6:\d+,\d+,5( -?\d+,-?\d+,5)+$/);

  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByText('You’ve answered every question.')).toBeVisible();
  await page.getByRole('dialog').getByRole('button', { name: 'Submit' }).click();
  await page.waitForURL(/\/s\/work\/a_[^/]+$/);
  const sub = (await storedSubmission(page, assignmentId))!;
  expect(sub.responses[0].answers[0]).toBe('They meet again after 60 days.');
  await signOut(page);

  // The teacher sees the page of working above the typed sentence, and grades it.
  await signInDemo(page, 'Teacher');
  await page.goto(`/t/c/c_math10a/submissions/${sub.id}`);
  await expect(page.getByRole('img', { name: 'The student’s working, page 1' })).toBeVisible();
  await expect(page.getByText('They meet again after 60 days.')).toBeVisible();
  await page.getByRole('radiogroup', { name: 'Points' }).getByRole('radio', { name: '4', exact: true }).click();
  await page.getByRole('button', { name: 'Save grade' }).click();
  await expect(page.getByText('Grade saved')).toBeVisible();
  expect(errors).toEqual([]);
});

test('the grading view shows a written answer read-only, and says when nothing was given', async ({ page }) => {
  const errors = trackErrors(page);
  const title = `Read-only answers ${Date.now() % 100000}`;

  // The teacher sets homework with one written question.
  await signInDemo(page, 'Teacher');
  await page.goto('/t/c/c_math10a/assignments/new?type=homework');
  await page.getByLabel('Title').fill(title);
  await page.getByRole('button', { name: 'Written', exact: true }).click();
  await page.getByPlaceholder(/Explain why/).fill('Find the $x$- and $y$-intercepts of $y=-3x+9$. Show the substitution used for each intercept.');
  await page.getByRole('button', { name: 'Publish & notify students' }).click();
  await page.waitForURL(/\/assignments\/a_/);
  const assignmentId = page.url().split('/assignments/')[1];
  await signOut(page);

  // The student opens the canvas but submits without typing or drawing anything.
  await signInDemo(page, 'Student');
  await page.goto(`/s/work/${assignmentId}`);
  await page.getByRole('button', { name: /^Start/ }).click();
  await page.waitForURL(/\/take$/);
  await page.getByRole('radio', { name: 'Lined paper' }).click();
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByText(/unanswered question/)).toBeVisible();
  await page.getByRole('dialog').getByRole('button', { name: 'Submit' }).click();
  await page.waitForURL(/\/s\/work\/a_[^/]+$/);
  const sub = (await storedSubmission(page, assignmentId))!;
  await signOut(page);

  // The teacher sees a clear note, never an empty box that looks like it can be typed in.
  await signInDemo(page, 'Teacher');
  await page.goto(`/t/c/c_math10a/submissions/${sub.id}`);
  await expect(page.getByText('No answer was given. Nothing was typed or drawn for this question.')).toBeVisible();
  await expect(page.getByPlaceholder('Write your answer. Explain your reasoning in full sentences.')).toHaveCount(0);
  await signOut(page);

  // A typed answer on its own is shown as text, read-only.
  await page.evaluate(
    ({ id }) => {
      const db = JSON.parse(localStorage.getItem('educore-demo-db-v1')!);
      const s = db.submissions.find((x: { id: string }) => x.id === id);
      s.responses[0] = { ...(s.responses[0] ?? { hintsUsed: 0 }), answers: ['Set y = 0, so x = 3. Set x = 0, so y = 9.'] };
      localStorage.setItem('educore-demo-db-v1', JSON.stringify(db));
    },
    { id: sub.id },
  );
  await signInDemo(page, 'Teacher');
  await page.goto(`/t/c/c_math10a/submissions/${sub.id}`);
  await expect(page.getByText('Set y = 0, so x = 3. Set x = 0, so y = 9.')).toBeVisible();
  await expect(page.getByRole('textbox', { name: /answer/i })).toHaveCount(0);
  await expect(page.getByPlaceholder('Write your answer. Explain your reasoning in full sentences.')).toHaveCount(0);
  expect(errors).toEqual([]);
});
