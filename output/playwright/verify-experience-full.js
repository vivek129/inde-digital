async (page) => {
  const base = new URL(page.url()).origin;
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.emulateMedia({reducedMotion:'reduce'});
  const names=['Brand & strategy','Creative & content','Performance & growth','AI & automation'];
  const keys=['strategy','creative','growth','automation'];
  for(let index=0;index<4;index++) {
    await page.goto(base+'/');
    await page.getByRole('tab',{name:names[index],exact:true}).click();
    const panel=page.getByRole('tabpanel');
    await panel.locator('img').evaluate(image=>image.decode());
    await panel.getByRole('link',{name:'Build a brief for this service'}).click();
    await page.waitForURL('**/contact/?service='+keys[index]);
    assert(await page.getByRole('checkbox',{name:names[index],exact:true}).isChecked(),'Service CTA preselects '+keys[index]);
    assert(await page.getByRole('checkbox').filter({visible:true}).count()===5,'All brief choices available');
  }
  await page.goto(base+'/contact/?service=unknown');
  await page.getByRole('button',{name:'Review your brief'}).click();
  assert(await page.locator('input[name=name]').evaluate(input=>!input.validity.valid),'Required field validation');
  assert(await page.getByRole('checkbox',{checked:true}).count()===0,'Unknown service selects nothing');
  await page.getByLabel('Your name',{exact:false}).fill('  Preview Tester  ');
  await page.getByLabel('Company',{exact:true}).fill('INDE preview');
  await page.getByLabel('Email',{exact:false}).fill('invalid');
  await page.getByLabel('What are you building?',{exact:false}).fill('A campaign with a connected enquiry journey.');
  await page.getByRole('button',{name:'Review your brief'}).click();
  assert(await page.locator('input[name=email]').evaluate(input=>input.validity.typeMismatch),'Email validation');
  await page.getByLabel('Email',{exact:false}).fill('preview@example.com');
  await page.getByLabel('What are you building?',{exact:false}).fill('               ');
  await page.getByRole('button',{name:'Review your brief'}).click();
  assert(await page.locator('textarea').evaluate(input=>!input.validity.valid),'Whitespace project rejected');
  await page.getByLabel('What are you building?',{exact:false}).fill('A campaign with a connected enquiry journey.');
  assert(await page.evaluate(()=>!localStorage.getItem('inde-project-draft')),'No automatic personal data storage');
  await page.getByRole('button',{name:'Review your brief'}).click();
  const reviewHeading=page.getByRole('heading',{name:'Your project brief'});
  await reviewHeading.waitFor();
  assert(await reviewHeading.evaluate(el=>el===document.activeElement),'Review heading receives focus');
  const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download brief',exact:true}).click()]);
  await download.saveAs('output/playwright/INDE-test-brief.txt');
  assert(download.suggestedFilename()==='INDE-project-brief.txt','Brief download');
  assert((await page.getByRole('status').innerText()).includes('has not been sent'),'Honest download status');
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new Error('Denied')}}}));
  await page.getByRole('button',{name:'Copy brief',exact:true}).click();
  assert((await page.getByRole('status').innerText()).includes('Download your brief instead'),'Clipboard failure fallback');
  await page.getByRole('button',{name:'Edit details'}).click();
  assert(await page.getByLabel('Your name',{exact:false}).inputValue()==='Preview Tester','Review normalizes and preserves details');
  await page.evaluate(()=>localStorage.setItem('inde-project-draft','{broken'));
  await page.reload();
  assert(await page.getByRole('button',{name:'Restore draft'}).count()===0,'Malformed draft ignored');
  await page.evaluate(()=>localStorage.removeItem('inde-project-draft'));
  const routes=['/','/services/','/work/','/work/inde-in-motion/','/about/','/insights/','/insights/attention-is-a-start/','/insights/automate-friction/','/insights/identity-that-moves/','/contact/','/brand/'];
  const layouts=[];
  for(const width of [1440,768,390,320]) {
    await page.setViewportSize({width,height:1000});
    for(const route of routes) {
      const response=await page.goto(base+route);
      assert(response.status()===200,'Route resolves '+route);
      await page.evaluate(()=>document.fonts.ready);
      assert(await page.getByRole('heading',{level:1}).count()===1,'One page heading '+route);
      assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'No page overflow '+width+' '+route);
      if(route==='/') {
        for(const tab of await page.getByRole('tab').all()) assert(await tab.isVisible(),'All service choices visible '+width);
        await page.locator('#services').scrollIntoViewIfNeeded();
        await page.getByRole('tabpanel').locator('img').evaluate(image=>image.decode());
      }
      layouts.push({width,route});
    }
  }
  const browser=page.context().browser();
  const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const staticPage=await noJS.newPage();
  await staticPage.goto(base+'/');
  assert(await staticPage.getByRole('navigation',{name:'Main navigation'}).getByRole('link').count()===5,'No-JS navigation links');
  assert(await staticPage.getByRole('navigation',{name:'Main navigation'}).isVisible(),'No-JS navigation visible');
  assert(await staticPage.locator('.spotlight-fallback a').count()===3,'No-JS service fallback');
  await staticPage.goto(base+'/contact/?service=growth');
  assert(await staticPage.getByRole('button',{name:'Review your brief'}).isDisabled(),'No-JS prevents accidental form data in URL');
  await noJS.close();
  const storage=await browser.newContext();
  await storage.addInitScript(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='inde-project-draft')throw new Error('Storage unavailable');return original.call(this,key,value)}});
  const privatePage=await storage.newPage();
  await privatePage.goto(base+'/contact/');
  await privatePage.getByRole('button',{name:'Save draft on this device'}).click();
  assert((await privatePage.getByRole('status').innerText()).includes('could not save'),'Storage failure fallback');
  await storage.close();
  assert(errors.length===0,'Browser errors: '+errors.join('; '));
  return {passed:true,serviceJourneys:4,layouts:layouts.length,validation:true,downloads:true,noJavaScript:true,storageFailure:true,clipboardFailure:true,browserErrors:errors};
}
