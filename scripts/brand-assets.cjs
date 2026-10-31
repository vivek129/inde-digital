const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const potrace = require('potrace');
const {GlobalFonts,convertSVGTextToPath}=require('@napi-rs/canvas');
const out = path.resolve('public/brand-assets');
(async () => {
  fs.mkdirSync(out,{recursive:true});
  const mask = await sharp('source-assets/original-symbol.png').flatten({background:'#ffffff'}).greyscale().png().toBuffer();
  const traced = await new Promise((resolve,reject)=>potrace.trace(mask,{threshold:210,turdSize:8,alphaMax:1,optTolerance:0.25},(e,s)=>e?reject(e):resolve(s)));
  const shape = traced.match(/<path[^>]+d="([^"]+)"/)[1];
  fs.writeFileSync('src/mark.json',JSON.stringify({path:shape}));
  const svg = (w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
  const mark = (color,transform='')=>`<path fill="${color}" fill-rule="evenodd" transform="${transform}" d="${shape}"/>`;
  for(const [name,color] of Object.entries({orange:'#FF6200',navy:'#0B2347',black:'#000000',white:'#FFFFFF'})) {
    const source=svg(823,486,mark(color));
    fs.writeFileSync(`${out}/symbol-${name}.svg`,source);
    await sharp(Buffer.from(source)).resize(1646).png().toFile(`${out}/symbol-${name}.png`);
  }
  fs.writeFileSync(`${out}/favicon.svg`,svg(64,64,`<rect width="64" height="64" rx="14" fill="#0B2347"/>${mark('#FF6200','translate(5 16) scale(.0656)')}`));
  for(const size of [16,32,64,180]) await sharp(`${out}/favicon.svg`).resize(size).png().toFile(`${out}/favicon-${size}.png`);
  fs.writeFileSync(`${out}/avatar.svg`,svg(800,800,`<rect width="800" height="800" fill="#0B2347"/>${mark('#FF6200','translate(80 210) scale(.778)')}`));
  await sharp(`${out}/avatar.svg`).png().toFile(`${out}/avatar.png`);
  GlobalFonts.registerFromPath('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2','Manrope');
  const text=(copy,x,y,size,color='#0B2347',weight=800,extra='')=>`<text x="${x}" y="${y}" font-family="Manrope" font-size="${size}" font-weight="${weight}" fill="${color}" ${extra}>${copy}</text>`;
  const word=(x,y,size,color='#0B2347')=>text('INDE',x,y,size,color,800)+text('DIGITAL',x+size*2.83,y,size,color,400);
  async function save(name,w,h,body,png=true){const data=convertSVGTextToPath(svg(w,h,body));fs.writeFileSync(`${out}/${name}.svg`,data);if(png)await sharp(data).png().toFile(`${out}/${name}.png`)}
  for(const [name,color] of Object.entries({color:'#FF6200',orange:'#FF6200',navy:'#0B2347',black:'#000000',white:'#FFFFFF'})){
    const type=name==='color'?'#0B2347':color;
    await save(`horizontal-${name}`,1200,280,mark(color,'translate(35 46) scale(.38)')+word(400,170,87,type));
    await save(`stacked-${name}`,1000,860,mark(color,'translate(140 50) scale(.875)')+word(115,665,103,type));
    await save(`wordmark-${name}`,1000,180,word(24,127,116,type));
  }
  const navy='#0B2347', orange='#FF6200',paper='#F7F7F5';
  await save('linkedin-banner',1584,396,`<rect width="1584" height="396" fill="${paper}"/>${mark(orange,'translate(90 90) scale(.42)')}${text('Ideas Into',580,150,78)}${text('Impact.',580,255,100,orange)}${text('STRATEGY · CREATIVE · PERFORMANCE · AI &amp; AUTOMATION',587,320,18,navy,500)}`);
  await save('social-post',1080,1080,`<rect width="1080" height="1080" fill="${navy}"/>${text('INDE DIGITAL',70,110,32,'white',700)}${text('Good ideas.',70,420,110,'white')}${text('Better',70,560,110,'white')}${text('execution.',70,700,110,orange)}${mark(orange,'translate(690 840) scale(.35)')}${text('IDEAS INTO IMPACT.',70,1000,22,'white',500)}`);
  await save('social-story',1080,1920,`<rect width="1080" height="1920" fill="${paper}"/>${word(85,300,46)}${text('Make',75,780,210)}${text('it move.',75,1000,210,orange)}${mark(orange,'translate(270 1150) scale(.7)')}${text('GOOD IDEAS DESERVE BETTER EXECUTION.',85,1620,25,navy,500)}`);
  await save('presentation-cover',1920,1080,`<rect width="1920" height="1080" fill="${paper}"/>${word(100,145,44)}${text('Ideas Into',95,530,155)}${text('Impact.',95,725,200,orange)}${mark(orange,'translate(1190 420) scale(.72)')}${text('STRATEGY · CREATIVE · PERFORMANCE · AI &amp; AUTOMATION',100,950,23,navy,500)}`);
  await save('proposal-cover',794,1123,`<rect width="794" height="1123" fill="${paper}"/>${word(65,105,34)}${text('GOOD IDEAS.',65,310,24,navy,500)}${text('The next',60,445,88)}${text('move.',60,555,120,orange)}${mark(orange,'translate(380 650) scale(.42)')}${text('[CLIENT / PROJECT]',65,900,26,navy,600)}${text('[DATE]',65,950,20,navy,500)}${text('IDEAS INTO IMPACT.',65,1050,18,navy,500)}`);
  await save('business-card-front',1050,600,`<rect width="1050" height="600" fill="${navy}"/>${mark(orange,'translate(290 105) scale(.57)')}${word(280,480,56,'#FFFFFF')}`);
  await save('business-card-back',1050,600,`<rect width="1050" height="600" fill="${paper}"/>${word(70,110,44)}${text('[YOUR NAME]',70,265,46)}${text('[ROLE]',70,315,24,navy,500)}${text('[EMAIL]  /  [PHONE]',70,435,26,navy,400)}${text('[WEBSITE]',70,480,26,navy,400)}${mark(orange,'translate(720 370) scale(.3)')}`);
  fs.copyFileSync('node_modules/@fontsource-variable/manrope/LICENSE',`${out}/Manrope-OFL.txt`);
  fs.copyFileSync('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',`${out}/Manrope-variable-latin.woff2`);
  console.log('Outlined Manrope lockups and reusable brand applications generated.');
  console.log('Source silhouette vectorised; symbol colours, favicon and avatar generated.');
})();
