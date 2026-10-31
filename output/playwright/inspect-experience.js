async (page) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('http://127.0.0.1:4180/');
  await page.screenshot({path:'output/playwright/experience-home-desktop.png',fullPage:true});
  await page.locator('#services').scrollIntoViewIfNeeded();
  await page.screenshot({path:'output/playwright/experience-services-desktop.png'});
  await page.goto('http://127.0.0.1:4180/contact/?service=growth');
  await page.screenshot({path:'output/playwright/experience-contact-desktop.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});
  await page.goto('http://127.0.0.1:4180/');
  await page.screenshot({path:'output/playwright/experience-home-mobile.png',fullPage:true});
  return {bodyWidth:await page.evaluate(()=>document.body.scrollWidth)};
}
