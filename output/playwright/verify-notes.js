async (page) => {
  const base = 'http://127.0.0.1:4181';
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.emulateMedia({reducedMotion:'no-preference'});
  const checks = [];
  const slugs = ['attention-is-a-start','automate-friction','identity-that-moves'];
  for (const width of [1440,768,390,320]) {
    await page.setViewportSize({width,height:1000});
    for (const route of ['/', '/insights/']) {
      await page.goto(base+route);
      const grid = page.locator('.insight-grid');
      await grid.scrollIntoViewIfNeeded();
      await page.waitForTimeout(900);
      assert(await grid.locator('.insight-card').count()===3,'Three articles on '+route);
      assert(await grid.locator('.note-diagram, .creative, .identity-showcase').count()===0,'Legacy artwork removed');
      const covers = await grid.locator('.insight-cover').evaluateAll(covers => covers.map(cover => { const rect=cover.getBoundingClientRect(); return {width:rect.width,height:rect.height}; }));
      assert(covers.every(cover => Math.abs(cover.width/cover.height-1.5)<0.03),'Consistent image aspect ratio');
      const poster = await grid.locator('.insight-identity').evaluate(art => {
        const box=art.getBoundingClientRect();
        const logo=art.querySelector('svg').getBoundingClientRect();
        const text=art.querySelector('.insight-identity-body p').getBoundingClientRect();
        const footer=art.querySelector('.insight-identity-footer').getBoundingClientRect();
        return {contained:logo.left>=box.left && logo.right<=box.right && logo.top>=box.top && logo.bottom<=box.bottom, separated:text.right+8<=logo.left, footerVisible:footer.bottom<=box.bottom+1};
      });
      assert(poster.contained && poster.separated && poster.footerVisible,'Poster clipped/overlapping at '+width+route);
      for (let index=0;index<3;index++) {
        assert(await grid.locator('.insight-card').nth(index).getAttribute('href')==='/insights/'+slugs[index]+'/','Article destination');
      }
      for (const image of await grid.locator('img').all()) { await image.scrollIntoViewIfNeeded(); await image.evaluate(image=>image.decode()); }
      assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'Horizontal overflow '+width+route);
      checks.push({width,route,poster});
    }
  }
  await page.setViewportSize({width:1440,height:1000});
  await page.goto(base);
  await page.evaluate(()=>window.scrollTo({top:document.querySelector('#notes').getBoundingClientRect().top+scrollY-105,behavior:'instant'}));
  await page.waitForTimeout(1100);
  await page.screenshot({path:'output/playwright/notes-editorial-desktop.png'});
  await page.locator('.insight-card').first().click();
  await page.waitForURL('**/insights/attention-is-a-start/');
  assert(page.url().endsWith('/insights/attention-is-a-start/'),'Article navigation');
  const articleChecks=[];
  for (const width of [1440,390]) {
    await page.setViewportSize({width,height:1000});
    for (const slug of slugs) {
      const response=await page.goto(base+'/insights/'+slug+'/');
      assert(response.status()===200,'Article route');
      await page.locator('.insight-article-cover').scrollIntoViewIfNeeded();
      assert(await page.locator('h1').isVisible(),'Article heading');
      assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'Article overflow');
      articleChecks.push({slug,width});
    }
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base);
  await page.evaluate(()=>window.scrollTo({top:document.querySelector('#notes').getBoundingClientRect().top+scrollY-85,behavior:'instant'}));
  await page.waitForTimeout(1100);
  await page.screenshot({path:'output/playwright/notes-editorial-mobile.png'});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('.insight-card').first().hover();
  assert(await page.locator('.insight-card img').first().evaluate(image=>getComputedStyle(image).transform)==='none','Reduced motion disables hover zoom');
  await page.emulateMedia({reducedMotion:'no-preference'});
  const context=await page.context().browser().newContext({javaScriptEnabled:false});
  const staticPage=await context.newPage();
  await staticPage.goto(base);
  assert(await staticPage.locator('.insight-card').count()===3,'Cards available without JavaScript');
  assert(await staticPage.locator('.insight-identity').isVisible(),'Brand artwork available without JavaScript');
  await context.close();
  assert(errors.length===0,errors.join('; '));
  return {responsiveCardChecks:checks.length,checks,articleChecks:articleChecks.length,navigation:'passed',reducedMotion:'passed',noJavaScript:'passed',errors};
}

