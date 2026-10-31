async (page) => {
  await page.setViewportSize({width:1440,height:1080});
  await page.goto('http://127.0.0.1:4180/');
  await page.getByRole('tab', {name:'Performance & growth',exact:true}).click();
  await page.evaluate(() => window.scrollTo({top:document.querySelector('#services').getBoundingClientRect().top+scrollY-112,behavior:'instant'}));
  await page.waitForTimeout(1200);
  await page.screenshot({path:'output/playwright/showcase-growth-v3.png'});
  await page.getByRole('tab', {name:'AI & automation',exact:true}).click();
  await page.waitForTimeout(1000);
  await page.screenshot({path:'output/playwright/showcase-automation-v3.png'});
  return {screenshots:2};
}
