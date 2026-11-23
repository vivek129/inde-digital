async(page)=>{
 const base='http://127.0.0.1:4181';const assert=(ok,message)=>{if(!ok)throw new Error(message)};
 await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/');
 await page.getByRole('button',{name:'Explore in 3D',exact:true}).click();await page.waitForFunction(()=>document.querySelector('[data-scene-loaded="true"]'));
 await page.getByRole('button',{name:'Back to still',exact:true}).click();await page.waitForTimeout(1800);
 assert(await page.locator('.nd-scene-status').count()===0,'Closing 3D must not report failure');
 await page.getByRole('button',{name:'Explore in 3D',exact:true}).click();await page.waitForFunction(()=>document.querySelector('[data-scene-loaded="true"]'));
 await page.getByRole('button',{name:'Back to still',exact:true}).click();await page.getByRole('button',{name:'Explore in 3D',exact:true}).click();await page.waitForTimeout(1800);
 assert(await page.locator('[data-scene-loaded="true"]').count()===1,'Reopened 3D survives stale teardown');assert(await page.locator('.nd-scene-status').count()===0,'No false 3D failure');
 return {passed:true};
}
