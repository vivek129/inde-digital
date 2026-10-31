async (page) => {
  const base = 'http://127.0.0.1:4181';
  const assert = (ok, label) => { if (!ok) throw new Error(label); };
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const checks = [];
  const routes = ['/', '/services/', '/about/', '/work/', '/work/inde-in-motion/', '/insights/', '/insights/attention-is-a-start/', '/insights/automate-friction/', '/insights/identity-that-moves/', '/contact/', '/brand/'];
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      const response = await page.goto(base + route);
      assert(response.status() === 200, route + ': HTTP failure');
      await page.locator('main').waitFor();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert(!overflow, route + ': overflow at ' + width);
      checks.push({ route, width, overflow });
    }
  }
  await page.goto(base);
  await page.waitForTimeout(1500);
  assert(await page.locator('.practice-card').count() === 4, 'Four services must be visible');
  const rejectedImages = await page.locator('img').evaluateAll(images => images.filter(image => /flow-hero|identity-still-life|studio-editorial/.test(image.getAttribute('src') || '')).length);
  assert(rejectedImages === 0, 'Rejected imagery must not be used');
  const names = await page.locator('.practice-card h3').allTextContents();
  assert(names.join('|').includes('Brand & strategy') && names.join('|').includes('AI & automation'), 'Service labels must match INDE offerings');
  for (const key of ['.diagram-growth', '.diagram-automation']) {
    const diagram = page.locator(key).first();
    await diagram.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    assert(await diagram.getAttribute('role') === 'img' && !!await diagram.getAttribute('aria-label'), 'Diagram needs an accessible description');
    assert(await diagram.locator('.diagram-node').count() >= 4, 'Diagram must explain a workflow');
  }
  await page.locator('.practice-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'output/playwright/service-grid-v2.png' });
  await page.locator('.practice-growth').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'output/playwright/service-diagrams-v2.png' });
  for (const id of ['brand-strategy', 'creative-content', 'performance-growth', 'ai-automation']) {
    await page.goto(base + '/services/#' + id);
    assert(await page.locator('#' + id).count() === 1, 'Service anchor missing: ' + id);
    await page.locator('#' + id).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    assert(await page.locator('#' + id + ' h2').isVisible(), 'Service heading missing: ' + id);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'output/playwright/services-mobile-v2.png' });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services', exact: true }).click();
  assert(page.url().endsWith('/services/'), 'Mobile menu navigation failed');
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(base);
  assert(!await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), 'Home overflow at 320');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base);
  for (const card of await page.locator('.practice-card').all()) { await card.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); }
  const images = await page.locator('img').evaluateAll(images => images.map(image => ({ alt:image.alt, loaded:image.complete && image.naturalWidth > 0 })));
  assert(images.every(image => image.loaded), 'All service images must load');
  await page.evaluate(() => window.scrollTo({ top:0, behavior:'instant' }));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'output/playwright/services-hero-v2.png' });
  const browser = page.context().browser();
  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await staticContext.newPage();
  await staticPage.goto(base);
  assert(await staticPage.locator('.practice-card').count() === 4, 'Services missing without JavaScript');
  assert(await staticPage.locator('.diagram-automation').isVisible(), 'Automation diagram missing without JavaScript');
  await staticContext.close();
  assert(errors.length === 0, errors.join('; '));
  return { responsiveChecks: checks.length, checks, serviceAnchors:4, mobileNavigation:'passed', oldImagesRemoved:true, images, noJavaScript:'passed', errors };
}
