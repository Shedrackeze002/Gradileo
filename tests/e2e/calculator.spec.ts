import { expect, test } from '@playwright/test';
import { signInDemo, trackErrors } from './helpers.ts';

test('the calculator works inside an exam without counting as leaving, and the teacher can switch it off', async ({ page }) => {
  const errors = trackErrors(page);
  await signInDemo(page, 'Student');

  // Open the demo trigonometry exam again, with exam mode on.
  const setExam = (calculator: boolean) =>
    page.evaluate((calculator) => {
      const key = Object.keys(localStorage).find((k) => (localStorage.getItem(k) ?? '').includes('Unit 2 Test'))!;
      const db = JSON.parse(localStorage.getItem(key)!);
      const a = db.assignments.find((x: { title: string }) => x.title === 'Unit 2 Test: Trigonometry');
      a.dueAt = new Date(Date.now() + 5 * 864e5).toISOString();
      Object.assign(a.settings, { lockdown: true, maxExits: 3, calculator });
      db.submissions = db.submissions.filter((s: { assignmentId: string }) => s.assignmentId !== a.id);
      localStorage.setItem(key, JSON.stringify(db));
      return a.id as string;
    }, calculator);
  const open = async (calculator: boolean) => {
    const id = await setExam(calculator);
    await page.goto(`/s/work/${id}/take`);
    await page.getByRole('button', { name: /^Start/ }).click();
    await page.getByRole('button', { name: 'Question 5', exact: true }).click();
  };

  await open(true);
  const button = page.getByRole('button', { name: 'Calculator', exact: true });
  await button.click();
  const calc = page.getByRole('dialog', { name: 'Scientific calculator' });
  const press = async (...keys: string[]) => {
    for (const k of keys) await calc.getByRole('button', { name: k, exact: true }).click();
  };
  const result = calc.getByTestId('calculator-result');

  await press('2nd', 'inverse tangent', '2', '8', 'divide', '4', '0', 'equals');
  await expect(result).toHaveText('= 34.9920202');
  // A digit typed on a keyboard after "=" starts a new sum, and an operator carries on.
  await page.keyboard.type('5');
  await expect(calc.getByRole('textbox')).toHaveValue('5');
  await page.keyboard.press('Enter');
  await page.keyboard.type('*3');
  await expect(calc.getByRole('textbox')).toHaveValue('Ans*3');
  await expect(result).toHaveText('= 15');

  // The sum and its history stay on the next question, and nothing was recorded as leaving.
  await page.getByRole('button', { name: 'Question 6', exact: true }).click();
  await expect(calc.getByRole('textbox')).toHaveValue('Ans*3');
  // Typing goes to the new question's answer box, not into the calculator.
  await expect(calc.getByRole('textbox')).not.toBeFocused();
  await expect(page.getByText(/You left exam mode/)).toHaveCount(0);
  await press('Close calculator');
  await expect(calc).toHaveCount(0);

  await page.goto('/s');
  await open(false);
  await expect(page.locator('[data-question]')).toBeVisible();
  await expect(button).toHaveCount(0);
  expect(errors).toEqual([]);
});
