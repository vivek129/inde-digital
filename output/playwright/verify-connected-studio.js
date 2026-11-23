async (page) => {
  const base = 'http://127.0.0.1:4181';
  const assert = (value, message) => { if (!value) throw new Error(message); };
  await page.goto(base + '/');
  assert(await page.getByRole('heading', { level: 1 }).innerText() === 'Make your brand\nmean business.', 'Homepage must explain the business purpose');
  assert(await page.locator('.nd-service-card').count() === 4, 'All four services must be visible');
  await page.getByRole('button', { name: 'Follow up', exact: true }).click();
  assert(await page.getByRole('heading', { name: 'Keep the conversation moving.' }).isVisible(), 'Journey selection changes the example');
  await page.locator('.nd-service-card').filter({hasText:'Performance & growth'}).getByRole('link', {name:'Explore service'}).click();
  await page.waitForURL('**/services/#performance-growth');
  await page.locator('#performance-growth').getByRole('link', {name:'Start a growth project'}).click();
  await page.waitForURL('**/contact/?service=growth');
  assert(await page.getByRole('checkbox', {name:'Performance & growth', exact:true}).isChecked(), 'Selected service carries into the brief');
  return {passed:true};
}
