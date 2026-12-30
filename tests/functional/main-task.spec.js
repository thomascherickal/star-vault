import { test, expect } from '@playwright/test';

/** Presses Tab until the control with this name has focus. */
async function tabTo(page, locator) {
  for (let i = 0; i < 80; i += 1) {
    if (await locator.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('not reachable by keyboard');
}

test('write, pin, find and rehearse a story using only the keyboard', async ({ page }) => {
  await page.route('https://openrouter.ai/**', (r) => r.fulfill({ json: { data: [] }, headers: { 'access-control-allow-origin': '*' } })); // tabbing may pass the assistant
  await page.clock.install({ time: new Date(2027, 0, 15, 9, 0, 0) });
  await page.goto('./#/');
  await tabTo(page, page.getByRole('button', { name: 'Write my first story' }));
  await page.keyboard.press('Enter');
  const fields = [['Title', 'Faster builds'], ['Situation', 'Builds were slow.'], ['Task', 'Fix them.'], ['Action', 'I cached and split the tests.'], ['Result', 'I cut build time from 40 minutes to 9'], ['Job requirement it proves', 'CI']];
  for (const [label, text] of fields) {
    await tabTo(page, page.getByLabel(label, { exact: true }));
    await page.keyboard.type(text);
  }
  await expect(page.getByText('Your result has a number.')).toBeVisible();
  await tabTo(page, page.getByLabel('delivery', { exact: true }));
  await page.keyboard.press('Space');
  await tabTo(page, page.getByRole('button', { name: 'Pin to My Five' }));
  await page.keyboard.press('Enter');
  await expect(page.getByText('Pinned to My Five.')).toBeVisible();

  await tabToLink(page, 'Questions');
  await tabToLink(page, 'Tell me about the tightest deadline you have met.');
  await tabToLink(page, 'Rehearse this answer');
  await tabTo(page, page.getByRole('button', { name: 'Start' }));
  await page.keyboard.press('Enter');
  await page.clock.runFor(3000);
  await expect(page.getByRole('timer')).toHaveText('0:00');
  // Ten seconds of ticks, then the phone locks for almost two minutes.
  await page.clock.runFor(10000);
  await page.clock.fastForward(117000);
  await expect(page.getByRole('timer')).toHaveText('2:07');
  await expect(page.getByText('Over two minutes by 0:07')).toBeVisible();
  await tabTo(page, page.getByRole('button', { name: 'Stop' }));
  await page.keyboard.press('Enter');
  await tabTo(page, page.getByRole('button', { name: 'Smooth' }));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Saved: 2:07, Smooth' })).toBeVisible();
});

async function tabToLink(page, name) {
  await tabTo(page, page.getByRole('link', { name }).first());
  await page.keyboard.press('Enter');
}
