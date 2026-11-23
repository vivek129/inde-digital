async(page)=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:1000});await page.goto('http://127.0.0.1:4181/services/#ai-automation');
 await page.locator('#ai-automation img').evaluate(img=>img.decode());
 await page.locator('#ai-automation').scrollIntoViewIfNeeded();
 await page.screenshot({path:'output/playwright/connected-automation-final.png'});
 return {loaded:await page.locator('#ai-automation img').evaluate(img=>img.complete&&img.naturalWidth>0)};
}
