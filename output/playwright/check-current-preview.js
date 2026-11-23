async(page)=>{
 const base='http://127.0.0.1:4181';
 const results=[];
 for(const [route,status]of [['/brand/',200],['/this-page-is-missing/',404]]){const response=await page.goto(base+route);if(response.status()!==status)throw new Error('Unexpected status '+route);results.push({route,status:response.status()});}
 await page.setViewportSize({width:1440,height:1000});await page.emulateMedia({reducedMotion:'reduce'});await page.goto(base+'/');await page.locator('.nd-hero-image').evaluate(img=>img.decode());await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:'output/playwright/connected-home-preview.png'});
 return {results,preview:'ready'};
}
