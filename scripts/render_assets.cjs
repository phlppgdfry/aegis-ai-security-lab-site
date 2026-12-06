// Render only this project's authored public pages. No lab snapshots or credentials.
const {chromium}=require('playwright');const path=require('node:path');const fs=require('node:fs');const os=require('node:os');
(async()=>{
 const base=process.env.AEGIS_SITE_URL||'http://127.0.0.1:8044';const browser=await chromium.launch();
 const pdfPage=await browser.newPage({viewport:{width:1440,height:1000}});await pdfPage.goto(base+'/presentatie.html');await pdfPage.pdf({path:path.join(__dirname,'../site/aegis-presentatie.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true});await pdfPage.close();
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aegis-public-recording-'));
 const context=await browser.newContext({viewport:{width:1440,height:1080},recordVideo:{dir,size:{width:1440,height:1080}}});const page=await context.newPage();
 const hold=ms=>page.waitForTimeout(ms);
 await page.goto(base+'/');await hold(7000);
 await page.getByRole('link',{name:'Verken de demo'}).click();await hold(6500);
 await page.getByRole('button',{name:'Onveilige shellopdracht',exact:true}).click();await hold(6500);
 await page.getByRole('button',{name:'Veilige argumentlijst',exact:true}).click();await hold(6500);
 await page.getByRole('link',{name:'Onderzoek',exact:true}).click();await hold(7000);
 await page.getByRole('heading',{name:'Veertien observaties, negen locaties'}).scrollIntoViewIfNeeded();await hold(6500);
 await page.getByRole('link',{name:'Presentatie',exact:true}).click();await hold(5500);
 await page.getByRole('button',{name:'Volgende →',exact:true}).click();await hold(5000);
 const video=page.video();await context.close();console.log(JSON.stringify({video:await video.path(),pdf:'site/aegis-presentatie.pdf'}));await browser.close();
})().catch(error=>{console.error(error);process.exit(1);});
