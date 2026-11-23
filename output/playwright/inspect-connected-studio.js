async (page)=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('http://127.0.0.1:4181/');
 await page.evaluate(()=>document.fonts.ready);
 for(const image of await page.locator('img').all()){if(await image.isVisible()){await image.scrollIntoViewIfNeeded();await image.evaluate(image=>image.decode());}}
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
 await page.screenshot({path:'output/playwright/connected-home-desktop.png',fullPage:true});
 await page.screenshot({path:'output/playwright/connected-home-preview.png'});
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:4181/');
 await page.evaluate(()=>document.fonts.ready);
 for(const image of await page.locator('img').all()){if(await image.isVisible()){await image.scrollIntoViewIfNeeded();await image.evaluate(image=>image.decode());}}
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
 await page.screenshot({path:'output/playwright/connected-home-mobile.png',fullPage:true});
 await page.screenshot({path:'output/playwright/connected-mobile-preview.png'});
 return {width:await page.evaluate(()=>document.documentElement.scrollWidth),title:await page.getByRole('heading',{level:1}).innerText()};
}
