async(page)=>{
 const base='http://127.0.0.1:4181';await page.emulateMedia({reducedMotion:'reduce'});
 const shots=[];
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:1000});
  for(const [name,route] of [['services','/services/'],['about','/about/'],['work','/work/'],['insights','/insights/'],['contact','/contact/?service=growth'],['article','/insights/automate-friction/']]){
   await page.goto(base+route);await page.evaluate(()=>document.fonts.ready);
   if(name==='contact')await page.waitForFunction(()=>!document.querySelector('button[type=submit]').disabled);
   for(const image of await page.locator('main img').all()){if(await image.isVisible()){await image.scrollIntoViewIfNeeded();await image.evaluate(img=>img.decode());}}
   await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
   const path='output/playwright/connected-'+name+'-'+width+'.png';await page.screenshot({path,fullPage:true});shots.push(path);
  }
 }
 return {screenshots:shots};
}
