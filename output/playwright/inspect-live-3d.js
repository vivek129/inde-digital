async(page)=>{
 const base=new URL(page.url()).origin;
 await page.setViewportSize({width:1440,height:1000});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(base+'/');
 await page.getByRole('button',{name:'Explore in 3D',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('[data-scene-loaded="true"]'));
 await page.waitForTimeout(900);
 await page.screenshot({path:'output/playwright/connected-live-3d.png'});
 return {loaded:await page.locator('.nd-webgl').getAttribute('data-scene-loaded'),canvases:await page.locator('.nd-webgl canvas').count()};
}
