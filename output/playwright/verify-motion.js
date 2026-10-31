async (page) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  const base = 'http://127.0.0.1:4181';
  const assert = (value, message) => { if (!value) throw new Error(message); };
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base);
  await page.evaluate(() => localStorage.removeItem('inde-motion'));
  await page.reload();
  await page.getByRole('button', { name: 'Motion on', exact: true }).waitFor();
  await page.waitForTimeout(1600);
  const tickerPosition = () => page.locator('.ticker-track').evaluate(el => getComputedStyle(el).transform);
  const movingBefore = await tickerPosition();
  await page.waitForTimeout(250);
  assert(movingBefore !== await tickerPosition(), 'GSAP ticker must animate');
  await page.screenshot({ path: 'output/playwright/desktop-home.png' });
  await page.getByRole('button', { name: 'Motion on', exact: true }).click();
  await page.waitForTimeout(150);
  assert(await tickerPosition() === 'none', 'Motion off must revert transforms');
  await page.reload();
  await page.getByRole('button', { name: 'Motion off', exact: true }).waitFor();
  assert(await tickerPosition() === 'none', 'Motion off must survive reload');
  await page.getByRole('button', { name: 'Motion off', exact: true }).click();
  await page.waitForTimeout(350);
  const resumed = await tickerPosition();
  await page.waitForTimeout(200);
  assert(resumed !== await tickerPosition(), 'Motion must resume');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(350);
  assert(await tickerPosition() === 'none', 'System reduced motion must revert GSAP');
  assert(await page.getByRole('button', { name: 'Motion off', exact: true }).count() === 1, 'Motion UI must reflect system reduced motion');
  return { motionChecks: 'passed', errors };
}


