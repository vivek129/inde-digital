async (page) => {
  const assert = (ok, label) => { if (!ok) throw new Error(label); };
  const checks = [];
  for (const width of [320,390,768]) {
    await page.setViewportSize({width,height:1000});
    await page.goto('http://127.0.0.1:4181/about/');
    await page.waitForTimeout(1300);
    const contained = await page.locator('.journey-slot').evaluate(slot => {
      const box = slot.getBoundingClientRect();
      return [...slot.querySelectorAll('li')].every(item => item.getBoundingClientRect().bottom <= box.bottom + 1);
    });
    assert(contained, 'About journey clipped at ' + width);
    checks.push({width,journeyContained:contained});
  }
  await page.goto('http://127.0.0.1:4181/');
  const color = await page.locator('.practice-label').first().evaluate(el => getComputedStyle(el).color);
  assert(color === 'rgb(191, 73, 0)', 'Small labels must use accessible brand orange');
  const ratio = await page.evaluate(() => {
    const lum = rgb => rgb.map(c => { const s=c/255; return s<=0.04045?s/12.92:((s+0.055)/1.055)**2.4; }).reduce((sum,c,i) => sum+c*[0.2126,0.7152,0.0722][i],0);
    return (1.05)/(lum([191,73,0])+0.05);
  });
  assert(ratio >= 4.5,'Small label contrast below 4.5');
  return {checks,smallTextContrast:ratio};
}

