async (page) => {
  const base='http://127.0.0.1:4181';
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:1440,height:1000});
  async function ready() {
    await page.waitForFunction(()=>document.documentElement.classList.contains('motion-off'));
    await page.evaluate(()=>document.fonts.ready);
    for(const image of await page.locator('img').all()) {
      if(await image.isVisible()) { await image.scrollIntoViewIfNeeded(); await image.evaluate(image=>image.decode()); }
    }
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  }
  await page.goto(base+'/');
  await ready();
  await page.screenshot({path:'output/playwright/experience-home-desktop.png',fullPage:true});
  await page.screenshot({path:'output/playwright/experience-home-preview.png'});
  await page.getByRole('tab',{name:'Performance & growth',exact:true}).click();
  await page.getByRole('tabpanel').locator('img').evaluate(image=>image.decode());
  await page.evaluate(()=>window.scrollTo({top:document.querySelector('#services').getBoundingClientRect().top+scrollY-110,behavior:'instant'}));
  await page.screenshot({path:'output/playwright/experience-services-desktop.png'});
  await page.goto(base+'/contact/?service=growth');
  await page.getByRole('button',{name:'Review your brief'}).waitFor({state:'visible'});
  await page.waitForFunction(()=>!document.querySelector('button[type=submit]').disabled);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'output/playwright/experience-contact-desktop.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'/');
  await ready();
  await page.screenshot({path:'output/playwright/experience-home-mobile.png',fullPage:true});
  await page.screenshot({path:'output/playwright/experience-mobile-preview.png'});
  await page.getByRole('tab',{name:'AI & automation',exact:true}).click();
  await page.getByRole('tabpanel').locator('img').evaluate(image=>image.decode());
  await page.evaluate(()=>window.scrollTo({top:document.querySelector('.spotlight-tabs').getBoundingClientRect().top+scrollY-92,behavior:'instant'}));
  await page.screenshot({path:'output/playwright/experience-services-mobile.png'});
  return {screenshots:7,decodedImages:true};
}
