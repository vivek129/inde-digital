async(page)=>{
 const base='http://127.0.0.1:4181';const assert=(ok,message)=>{if(!ok)throw new Error(message)};
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:1000});
 const keys=['strategy','creative','growth','automation'];const names=['Brand & strategy','Creative & content','Performance & growth','AI & automation'];const ids=['brand-strategy','creative-content','performance-growth','ai-automation'];const linkNames=['Start a brand project','Start a creative project','Start a growth project','Start an automation project'];
 for(let i=0;i<4;i++){
  await page.goto(base+'/');const card=page.locator('.nd-service-card').nth(i);await card.getByRole('link',{name:'Explore service'}).click();await page.waitForURL('**/services/#'+ids[i]);await page.locator('#'+ids[i]).getByRole('link',{name:linkNames[i]}).click();await page.waitForURL('**/contact/?service='+keys[i]);assert(await page.getByRole('checkbox',{name:names[i],exact:true}).isChecked(),'Service context '+keys[i]);
 }
 await page.goto(base+'/');
 const stages=['Get noticed','Make it count','Follow up'];const headings=['Start with the right attention.','Make the next step feel obvious.','Keep the conversation moving.'];
 for(let i=0;i<3;i++){const button=page.getByRole('button',{name:stages[i],exact:true});await button.focus();await button.press('Enter');assert(await button.getAttribute('aria-pressed')==='true','Journey button state');assert(await page.getByRole('heading',{name:headings[i]}).isVisible(),'Journey content '+i);}
 const faq=page.locator('summary').filter({hasText:'Do we need all four services?'});await faq.focus();await faq.press('Enter');assert(await page.locator('details[open]').count()===1,'Keyboard FAQ');
 await page.goto(base+'/contact/?service=unknown');assert(await page.getByRole('checkbox',{checked:true}).count()===0,'Invalid query ignored');
 await page.getByRole('button',{name:'Review your brief'}).click();assert(await page.locator('[name=name]').evaluate(el=>!el.validity.valid),'Required input');
 await page.getByLabel('Your name',{exact:false}).fill('Preview Tester');await page.getByLabel('Email',{exact:false}).fill('bad');await page.getByLabel('What are you building?',{exact:false}).fill('A clear brand and a connected campaign.');await page.getByRole('button',{name:'Review your brief'}).click();assert(await page.locator('[name=email]').evaluate(el=>el.validity.typeMismatch),'Email validation');
 await page.getByLabel('Email',{exact:false}).fill('preview@example.com');await page.getByRole('checkbox',{name:names[2],exact:true}).check();await page.getByRole('button',{name:'Save draft on this device'}).click();await page.reload();await page.getByRole('button',{name:'Restore draft'}).click();assert(await page.getByLabel('Your name',{exact:false}).inputValue()==='Preview Tester','Draft restore');assert(await page.getByRole('checkbox',{name:names[2],exact:true}).isChecked(),'Draft service restore');
 await page.getByRole('button',{name:'Review your brief'}).click();const heading=page.getByRole('heading',{name:'Your project brief'});await heading.waitFor();assert(await heading.evaluate(el=>el===document.activeElement),'Review focus');
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download brief',exact:true}).click()]);await download.saveAs('output/playwright/connected-test-brief.txt');assert((await page.getByRole('status').innerText()).includes('not been sent'),'Honest download status');
 await page.getByRole('button',{name:'Edit details'}).click();assert(await page.getByLabel('Your name',{exact:false}).inputValue()==='Preview Tester','Edit retains details');await page.getByRole('button',{name:'Delete saved draft'}).click();assert(await page.evaluate(()=>localStorage.getItem('inde-project-draft'))===null,'Delete draft');
 await page.goto(base+'/insights/');const first=page.locator('.nd-insight-card').first().getByRole('link');await first.click();await page.waitForURL('**/insights/attention-is-a-start/');assert(await page.getByRole('navigation',{name:'In this article'}).getByRole('link').count()===3,'Article table of contents');
 assert(errors.length===0,'Browser errors '+errors.join(';'));
 return {passed:true,serviceJourneys:4,journeyStages:3,keyboardFaq:true,briefValidation:true,draftRecovery:true,reviewDownloadEdit:true,articleNavigation:true,errors};
}
