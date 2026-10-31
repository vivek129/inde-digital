async (page) => {
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('http://127.0.0.1:4180/');
  await page.evaluate(() => window.scrollTo({top:document.querySelector('#notes').getBoundingClientRect().top+scrollY-105,behavior:'instant'}));
  await page.waitForTimeout(1200);
  await page.locator('.insight-cover img').first().evaluate(image=>image.decode());
  await page.locator('.insight-cover img').nth(1).evaluate(image=>image.decode());
  await page.screenshot({path:'output/playwright/notes-editorial-desktop.png'});
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(() => window.scrollTo({top:document.querySelector('#notes').getBoundingClientRect().top+scrollY-85,behavior:'instant'}));
  await page.waitForTimeout(1100);
  await page.screenshot({path:'output/playwright/notes-editorial-mobile.png'});
  return {screenshots:2};
}
