async (page) => {
  const base = 'http://127.0.0.1:4181';
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.emulateMedia({reducedMotion:'no-preference'});
  const names = ['Brand & strategy','Creative & content','Performance & growth','AI & automation'];
  const panelChecks = [];
  for (const width of [1440,768,390,320]) {
    await page.setViewportSize({width,height:1000});
    await page.goto(base);
    assert(await page.getByRole('tab').count() === 4,'Need four service tabs');
    assert(await page.locator('.practice-card').count() === 0,'Old card grid must be removed');
    assert(await page.locator('#services .service-diagram').count() === 0,'Oversized flowcharts must be removed');
    for (const name of names) {
      await page.getByRole('tab',{name,exact:true}).click();
      await page.waitForTimeout(700);
      const panel = page.getByRole('tabpanel');
      assert(await panel.count() === 1,'Exactly one panel should be exposed');
      assert(await page.getByRole('tab',{name,exact:true}).getAttribute('aria-selected') === 'true','Selected tab state');
      assert(await panel.locator('h3').isVisible(),'Panel headline visible');
      const image = panel.locator('img');
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(image => image.decode());
      assert(await image.evaluate(image => image.complete && image.naturalWidth > 0),'Service image loads');
      assert(await panel.locator('.service-route li').count() === 3,'Compact service explanation');
      assert(!await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),'Page overflows at '+width);
      panelChecks.push({width,name,passed:true});
    }
  }
  await page.setViewportSize({width:1440,height:1080});
  await page.goto(base);
  const strategy = page.getByRole('tab',{name:names[0],exact:true});
  await strategy.focus();
  await strategy.press('End');
  assert(await page.getByRole('tab',{name:names[3],exact:true}).getAttribute('aria-selected') === 'true','End selects final tab');
  await page.getByRole('tab',{name:names[3],exact:true}).press('ArrowRight');
  assert(await strategy.getAttribute('aria-selected') === 'true','Arrow wraps to first tab');
  await strategy.press('ArrowRight');
  assert(await page.getByRole('tab',{name:names[1],exact:true}).getAttribute('aria-selected') === 'true','Arrow selects next tab');
  await page.getByRole('tab',{name:names[1],exact:true}).press('Home');
  assert(await strategy.getAttribute('aria-selected') === 'true','Home selects first tab');
  await page.getByRole('tab',{name:names[2],exact:true}).click();
  await page.waitForTimeout(800);
  assert(await page.getByRole('tabpanel').locator('.spotlight-link').getAttribute('href') === '/services/#performance-growth','Correct service link');
  await page.evaluate(() => window.scrollTo({top:document.querySelector('#services').getBoundingClientRect().top+scrollY-112,behavior:'instant'}));
  await page.screenshot({path:'output/playwright/showcase-growth-v3.png'});
  await page.getByRole('tab',{name:names[3],exact:true}).click();
  await page.waitForTimeout(800);
  await page.screenshot({path:'output/playwright/showcase-automation-v3.png'});
  await page.getByRole('button',{name:'Motion on',exact:true}).click();
  await page.getByRole('tab',{name:names[2],exact:true}).click();
  assert(await page.getByRole('tabpanel').locator('.spotlight-copy').evaluate(element => element.style.transform === '' && element.style.opacity === ''),'Motion off leaves static panels');
  await page.getByRole('button',{name:'Motion off',exact:true}).click();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByRole('tab',{name:names[3],exact:true}).click();
  await page.waitForTimeout(100);
  assert(await page.getByRole('tabpanel').locator('.spotlight-copy').evaluate(element => element.style.transform === ''),'Reduced motion is respected');
  await page.emulateMedia({reducedMotion:'no-preference'});
  const routes = ['/services/','/about/','/work/','/work/inde-in-motion/','/insights/','/insights/attention-is-a-start/','/insights/automate-friction/','/insights/identity-that-moves/','/contact/','/brand/'];
  for (const route of routes) {
    const response = await page.goto(base+route);
    assert(response.status()===200,'Route failed: '+route);
    assert(!await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),'Route overflow '+route);
  }
  const noJs = await page.context().browser().newContext({javaScriptEnabled:false});
  const fallback = await noJs.newPage();
  await fallback.goto(base);
  assert(await fallback.locator('.spotlight-panel:not([hidden])').isVisible(),'Default service visible without JS');
  assert(await fallback.locator('.spotlight-fallback a').count()===3,'All remaining services linked without JS');
  await noJs.close();
  await page.setViewportSize({width:390,height:844});
  await page.goto(base);
  await page.getByRole('tab',{name:names[3],exact:true}).click();
  await page.evaluate(() => window.scrollTo({top:document.querySelector('.spotlight-tabs').getBoundingClientRect().top+scrollY-92,behavior:'instant'}));
  await page.waitForTimeout(800);
  await page.screenshot({path:'output/playwright/showcase-mobile-v3.png'});
  assert(errors.length===0,errors.join('; '));
  return {panelChecks:panelChecks.length,details:panelChecks,keyboard:'passed',motion:'passed',routes:routes.length,noJavaScript:'passed',errors};
}

