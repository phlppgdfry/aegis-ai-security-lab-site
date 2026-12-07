const {test,expect}=require('@playwright/test');
const os=require('node:os');const path=require('node:path');
for(const viewport of [{width:1487,height:1058},{width:390,height:844}]){
 test(`public demo and keyboard controls at ${viewport.width}px`,async({page,browserName})=>{
  await page.setViewportSize(viewport);const errors=[],requests=[];
  page.on('pageerror',error=>errors.push(error.message));const onConsole=message=>{if(['error','warning'].includes(message.type()))errors.push(message.text());};page.on('console',onConsole);
  page.on('request',request=>requests.push(request.url()));
  await page.goto('./');await expect(page).toHaveTitle('AEGIS — AI Security Lab');
  await expect(page.getByRole('heading',{level:1})).toContainText('Securityonderzoek');
  await page.keyboard.press(browserName==='webkit'?'Alt+Tab':'Tab');await expect(page.getByRole('link',{name:'Naar inhoud'})).toBeFocused();
  await page.keyboard.press('Enter');await expect(page.getByRole('main')).toBeFocused();
  await page.getByRole('button',{name:'Onveilige shellopdracht',exact:true}).click();
  await expect(page.getByRole('status')).toContainText('Een kandidaat vraagt om verificatie');
  await expect(page.locator('#source')).toContainText('subprocess.run(command, shell=True)');
  const shadow=page.getByRole('button',{name:'Lokale function shadowing'});await shadow.focus();await page.keyboard.press('Enter');
  await expect(shadow).toHaveAttribute('aria-pressed','true');await expect(page.getByRole('status')).toContainText('foutpositief');
  await page.getByRole('button',{name:'Volgend voorbeeld'}).click();await expect(page.getByRole('status')).toContainText('Geen match is geen veiligheidsgarantie');
  await shadow.click();await page.evaluate(()=>window.scrollTo(0,0));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect(errors).toEqual([]);
  // WebKit's screenshot helper injects inline CSS that our strict CSP rejects.
  // Verify app console health before capture; do not weaken the site's CSP.
  page.off('console',onConsole);
  await page.screenshot({path:path.join(os.tmpdir(),`aegis-public-${viewport.width}.png`),fullPage:true,caret:'initial'});
  expect(requests.every(url=>url.startsWith(new URL(page.url()).origin+'/'))).toBe(true);expect(errors).toEqual([]);
 });
}
test('research, presentation, PDF and recorded tour are available',async({page})=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('./onderzoek.html');await expect(page.getByRole('heading',{level:1})).toContainText('Een scan');
 await expect(page.getByRole('main')).toContainText('geen productiekwetsbaarheid bevestigd');
 await page.getByRole('link',{name:'Bekijk de presentatie'}).click();
 await expect(page.locator('.slide')).toHaveCount(6);
 await page.getByRole('button',{name:'Volgende →',exact:true}).click();await expect(page.getByRole('status')).toHaveText('Slide 2 van 6');
 await page.keyboard.press('End');await expect(page.getByRole('status')).toHaveText('Slide 6 van 6');await expect(page.getByRole('button',{name:'Volgende →',exact:true})).toBeDisabled();
 await page.keyboard.press('Home');await expect(page.getByRole('status')).toHaveText('Slide 1 van 6');
 const pdf=await page.request.get('./aegis-presentatie.pdf');expect(pdf.ok()).toBe(true);expect((await pdf.body()).subarray(0,5).toString()).toBe('%PDF-');
 await page.goto('./rondleiding.html');await expect.poll(()=>page.locator('video').evaluate(video=>video.duration)).toBeGreaterThan(30);
 await expect(page.locator('track')).toHaveAttribute('srclang','nl');await expect(page.getByRole('heading',{name:'De rondleiding in tekst'})).toBeVisible();
 await page.goto('./over.html');await expect(page.getByRole('main')).toContainText('De labrepository blijft privé');expect(errors).toEqual([]);
});

test('presentation waits for its deferred controls before accepting clicks',async({page})=>{
 let release;const gate=new Promise(resolve=>{release=resolve;});
 await page.route('**/slides.js',async route=>{await gate;await route.continue();});
 try{
  await page.goto('./presentatie.html',{waitUntil:'commit'});
  await expect(page.locator('.slide')).toHaveCount(6);
  await expect(page.getByRole('button',{name:'Volgende →',exact:true})).toBeDisabled();
 }finally{release();}
 await expect(page.getByRole('button',{name:'Volgende →',exact:true})).toBeEnabled();
 await page.getByRole('button',{name:'Volgende →',exact:true}).click();
 await expect(page.getByRole('status')).toHaveText('Slide 2 van 6');
});

test('320px reflow, reduced motion and forced colors preserve access to examples',async({page})=>{
 await page.setViewportSize({width:320,height:800});
 await page.emulateMedia({reducedMotion:'reduce',forcedColors:'active'});
 await page.goto('./');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
 expect(await page.evaluate(()=>matchMedia('(forced-colors: active)').matches)).toBe(true);
 await page.getByRole('button',{name:'Onveilige shellopdracht',exact:true}).click();
 await expect(page.getByRole('status')).toContainText('Een kandidaat vraagt om verificatie');
 const table=page.getByRole('region',{name:'Synthetische voorbeelden'});await table.focus();
 if(await table.evaluate(element=>element.scrollWidth>element.clientWidth)){
  await page.keyboard.press('ArrowRight');await expect.poll(()=>table.evaluate(element=>element.scrollLeft)).toBeGreaterThan(0);
 }
});
