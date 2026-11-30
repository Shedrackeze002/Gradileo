import { expect, test } from '@playwright/test';
import { signInDemo, trackErrors } from './helpers';

test('a teacher adds their own AI key, which lifts the draft limit and is used for the draft', async ({ page }) => {
  const errors = trackErrors(page);
  await signInDemo(page, 'Teacher');
  // The demo's teacher is also its administrator, who has no limit: make them an ordinary teacher.
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('educore-demo-db-v1')!);
    for (const u of db.users) u.platformAdmin = u.role === 'student' && u === db.users.find((x: { role: string }) => x.role === 'student');
    localStorage.setItem('educore-demo-db-v1', JSON.stringify(db));
  });
  await page.reload();

  // A stand-in Anthropic API: the key "bad" fails, any other works.
  const calls: Array<{ key: string; body: { model: string; system?: string } }> = [];
  await page.route('https://api.anthropic.com/v1/messages', async (route) => {
    const key = route.request().headers()['x-api-key'];
    const body = route.request().postDataJSON();
    calls.push({ key, body });
    if (key === 'bad') return route.fulfill({ status: 401, json: { type: 'error', error: { type: 'authentication_error', message: 'invalid x-api-key' } } });
    const asksForDraft = !JSON.stringify(body.messages).includes('Reply with the single word OK.');
    const text = asksForDraft ? JSON.stringify({ title: 'Quiz from my own AI', instructions: '', rationale: 'r', sections: [{ skillId: 'm1-referents', count: 2, difficulty: 'mixed' }], questions: [] }) : 'OK';
    return route.fulfill({ json: { model: body.model, stop_reason: 'end_turn', content: [{ type: 'text', text }] } });
  });

  // Without a key of their own, a teacher can ask for at most 40 questions.
  await page.goto('/t/c/c_math10a/assignments/new?type=quiz');
  await page.getByRole('button', { name: 'Draft with AI' }).click();
  let dialog = page.getByRole('dialog');
  await expect(dialog.getByText(/Up to 40 with Gradileo’s AI/)).toBeVisible();
  await expect(dialog.getByLabel('Number of questions')).toHaveAttribute('max', '40');

  await page.goto('/settings');
  await page.getByRole('button', { name: 'Add your own AI key' }).click();
  await page.getByLabel('AI service').selectOption('anthropic');
  await page.getByLabel('Model').fill('claude-sonnet-5-5');
  await page.getByLabel('API key').fill('bad');
  await page.getByRole('button', { name: 'Test and save' }).click();
  await expect(page.getByText(/The test request to Anthropic \(Claude\) did not work, so nothing was saved/)).toBeVisible();

  await page.getByLabel('API key').fill('sk-ant-good-key-1234');
  await page.getByRole('button', { name: 'Test and save' }).click();
  await expect(page.getByText('Your AI key works')).toBeVisible();
  await expect(page.getByText('In use', { exact: true })).toBeVisible();
  await expect(page.getByText('key …1234')).toBeVisible();
  // The key itself is never shown again.
  await expect(page.locator('input[type="password"][value*="sk-ant"]')).toHaveCount(0);

  // Now the teacher may ask for more, and the draft goes to their own service.
  await page.goto('/t/c/c_math10a/assignments/new?type=quiz');
  await page.getByRole('button', { name: 'Draft with AI' }).click();
  dialog = page.getByRole('dialog');
  await expect(dialog.getByText(/With your own AI key you can ask for up to 500/)).toBeVisible();
  await dialog.getByLabel('Unit').selectOption({ index: 0 });
  await dialog.getByLabel(/^1\.1 /).check();
  await dialog.getByLabel('Number of questions').fill('2');
  const before = calls.length;
  await dialog.getByRole('button', { name: 'Draft with AI' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByLabel('Title')).toHaveValue('Quiz from my own AI');
  expect(calls.length).toBeGreaterThan(before);
  expect(calls.at(-1)!.key).toBe('sk-ant-good-key-1234');

  // Removing the key brings back Gradileo's AI and its limit.
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('Key removed')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add your own AI key' })).toBeVisible();
  // The browser logs the stand-in's refusal of the bad key; nothing else may fail.
  expect(errors.filter((e) => !e.includes('status of 401'))).toEqual([]);
});
