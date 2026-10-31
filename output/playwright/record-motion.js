async (page) => {
  const context = await page.context().browser().newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference', recordVideo: { dir: 'output/playwright', size: { width: 1440, height: 1000 } } });
  const demo = await context.newPage();
  await demo.goto('http://127.0.0.1:4181/');
  await demo.waitForTimeout(1700);
  await demo.evaluate(() => window.scrollTo({ top: 850, behavior: 'smooth' }));
  await demo.waitForTimeout(1700);
  await demo.evaluate(() => window.scrollTo({ top: 1600, behavior: 'smooth' }));
  await demo.waitForTimeout(1600);
  await demo.evaluate(() => window.scrollTo({ top: 2200, behavior: 'smooth' }));
  await demo.waitForTimeout(1700);
  await demo.evaluate(() => window.scrollTo({ top: 2900, behavior: 'smooth' }));
  await demo.waitForTimeout(1600);
  const video = demo.video();
  await context.close();
  const path = await video.path();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('http://127.0.0.1:4181/');
  return { video: path };
}
