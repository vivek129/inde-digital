async(page)=>{
 const base='http://127.0.0.1:4181';
 const assert=(ok,message)=>{if(!ok)throw new Error(message)};
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.emulateMedia({reducedMotion:'reduce'});
 const routes=['/','/services/','/work/','/work/inde-in-motion/','/about/','/insights/','/insights/attention-is-a-start/','/insights/automate-friction/','/insights/identity-that-moves/','/contact/'];
 const layouts=[];
 for(const width of [1440,1024,768,390,320]){
  await page.setViewportSize({width,height:1000});
  for(const route of routes){
   const response=await page.goto(base+route);assert(response.status()===200,'HTTP '+route);
   await page.evaluate(()=>document.fonts.ready);
   assert(await page.getByRole('heading',{level:1}).count()===1,'One H1 '+route);
   const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,elements:[...document.querySelectorAll('main *')].filter(el=>el.getBoundingClientRect().right>innerWidth+1).slice(0,5).map(el=>el.className)}));
   assert(overflow.scroll<=width,'Overflow '+width+' '+route+': '+JSON.stringify(overflow));
   assert(await page.locator('a a').count()===0,'No nested links '+route);assert(!(await page.locator('main').innerText()).includes('<br'),'No literal markup '+route);
   for(const img of await page.locator('main img').all()){if(await img.isVisible()){await img.scrollIntoViewIfNeeded();await img.evaluate(img=>img.decode());}}
   layouts.push({width,route});
  }
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/');
 const menu=page.getByRole('button',{name:'Open menu',exact:true});await menu.click();await page.keyboard.press('Tab');
 assert(await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link').first().evaluate(el=>el===document.activeElement),'Menu keyboard order');
 await page.keyboard.press('Escape');assert(await menu.evaluate(el=>el===document.activeElement),'Escape focus recovery');
 await menu.click();await page.getByRole('link',{name:'INDE DIGITAL home',exact:true}).first().click();assert(await menu.getAttribute('aria-expanded')==='false','Logo closes menu');
 await page.setViewportSize({width:667,height:320});await menu.click();const nav=page.getByRole('navigation',{name:'Main navigation'});const box=await nav.boundingBox();assert(box.y+box.height<=321,'Landscape nav bound');await nav.getByRole('link',{name:'Start a project'}).scrollIntoViewIfNeeded();const last=await nav.getByRole('link',{name:'Start a project'}).boundingBox();assert(last.y+last.height<=321,'Landscape CTA reachable');
 await page.keyboard.press('Escape');await page.setViewportSize({width:390,height:844});
 const faq=page.locator('summary').filter({hasText:'Do we need all four services?'});await faq.click();assert(await page.locator('details[open]').count()===1,'FAQ opens');await faq.click();
 const noJS=await page.context().browser().newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const staticPage=await noJS.newPage();await staticPage.goto(base+'/');assert(await staticPage.getByRole('navigation',{name:'Main navigation'}).isVisible(),'No JS nav');assert(await staticPage.locator('.nd-service-card').count()===4,'No JS all services');assert(!await staticPage.getByRole('button',{name:'Explore in 3D'}).isVisible(),'No JS hides optional 3D control');await noJS.close();
 assert(errors.length===0,'Runtime errors '+errors.join(';'));
 return {passed:true,layouts:layouts.length,keyboard:true,landscape:true,faq:true,noJavaScript:true,runtimeErrors:errors};
}
