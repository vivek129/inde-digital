async (page) => {
  const base = new URL(page.url()).origin;
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  await page.goto(base+'/contact/?service=growth');
  assert(await page.getByRole('checkbox', {name:'Performance & growth',exact:true}).isChecked(), 'Service choice must carry into brief');
  await page.getByLabel('Your name', {exact:false}).fill('Preview Tester');
  await page.getByLabel('Email', {exact:false}).fill('test@example.com');
  await page.getByLabel('What are you building?', {exact:false}).fill('A search campaign with a better enquiry journey.');
  await page.getByRole('button', {name:'Review your brief'}).click();
  assert(await page.getByRole('heading', {name:'Your project brief'}).isVisible(), 'Brief review appears');
  await page.getByRole('button', {name:'Edit details'}).click();
  assert(await page.getByLabel('Your name', {exact:false}).inputValue()==='Preview Tester', 'Edit keeps form data');
  await page.getByRole('button', {name:'Save draft on this device'}).click();
  await page.reload();
  await page.getByRole('button', {name:'Restore draft'}).click();
  assert(await page.getByLabel('Your name', {exact:false}).inputValue()==='Preview Tester', 'Explicit restore recovers draft');
  await page.getByRole('button', {name:'Delete saved draft'}).click();
  assert(await page.evaluate(()=>localStorage.getItem('inde-project-draft'))===null, 'Delete removes draft');
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'/');
  const menu=page.getByRole('button', {name:'Open menu',exact:true});
  await menu.click();
  await page.keyboard.press('Tab');
  assert(await page.getByRole('navigation', {name:'Main navigation'}).getByRole('link').first().evaluate(el=>el===document.activeElement), 'Menu links follow toggle in keyboard order');
  await page.keyboard.press('Escape');
  assert(await menu.getAttribute('aria-expanded')==='false','Escape closes menu');
  assert(await menu.evaluate(el=>el===document.activeElement),'Escape returns focus to toggle');
  return {passed:true};
}

