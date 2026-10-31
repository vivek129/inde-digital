async (page) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  const base = 'http://127.0.0.1:4181';
  const assert = (value, message) => { if (!value) throw new Error(message); };
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const routes = ['/', '/services/', '/work/', '/work/inde-in-motion/', '/about/', '/insights/', '/insights/identity-that-moves/', '/contact/', '/brand/'];
  const checks = [];
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      const response = await page.goto(base + route);
      assert(response.status() === 200, route + ' HTTP failure');
      await page.locator('main').waitFor();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert(!overflow, route + ' overflows at ' + width);
      checks.push({ route, width, status: response.status(), overflow });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services', exact: true }).click();
  assert(page.url().endsWith('/services/'), 'Mobile navigation failed');
  await page.goto(base);
  await page.waitForTimeout(1600);
  await page.screenshot({ path: 'output/playwright/mobile-home.png' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base);
  await page.waitForTimeout(1600);
  await page.screenshot({ path: 'output/playwright/desktop-home.png' });
  for (const section of ['.image-stories', '.featured-work', '.notes', '.project-invitation']) {
    await page.locator(section).scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
  }
  const images = await page.locator('img').evaluateAll(elements => elements.map(image => ({ src: image.getAttribute('src'), loaded: image.complete && image.naturalWidth > 0 })));
  assert(images.every(image => image.loaded), 'An image failed to load');
  await page.locator('#perspective').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.screenshot({ path: 'output/playwright/desktop-editorial.png' });
  await page.getByRole('button', { name: 'Motion on', exact: true }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: 'output/playwright/desktop-full.png', fullPage: true });
  await page.getByRole('button', { name: 'Motion off', exact: true }).click();
  const noJs = await page.context().browser().newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await noJs.newPage();
  await staticPage.goto(base);
  assert(await staticPage.getByRole('heading', { name: 'Ideas into Impact.' }).isVisible(), 'No-JS hero missing');
  assert(await staticPage.locator('.capability-row').count() === 4, 'No-JS services missing');
  await noJs.close();
  assert(errors.length === 0, 'Browser errors: ' + errors.join('; '));
  return { checks, images, mobileNavigation: 'passed', noJavaScript: 'passed', browserErrors: errors };
}


