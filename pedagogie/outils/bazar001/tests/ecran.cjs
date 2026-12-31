const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']})
 try{
 let page=await b.newPage({viewport:{width:1280,height:875}}),state=401
 page.on('pageerror',err=>console.error(err))
 await page.route('**/*',route=>{
 let f=new URL(route.request().url()).pathname.split('/').pop()||'index.html'
 if(f==='api.php'){
 assert.equal(route.request().headers()['x-bazar'],'001')
 return route.fulfill({status:state,json:state===200?{time:'2026-12-31T08:30:00Z',counts:{tables_count:2,views_count:1,procedures_count:1,functions_count:1,triggers_count:1,events_count:1}}:{error:'Connexion requise'}})}
 const p=__dirname+'/../passage/admin/bazar/'+f
 return fs.existsSync(p)?route.fulfill({path:p}):route.fulfill({status:404})
 })
 await page.goto('https://exemple.test/admin/bazar/')
 await page.waitForSelector('#status a')
 state=200; await page.click('#refresh');await page.waitForSelector('#summary b')
 assert.equal(await page.textContent('#summary b'),'7')
 await page.evaluate(()=>document.querySelector('#stamp').textContent='Aperçu · Base de test MySQL')
 await page.screenshot({path:'apercu.png',fullPage:true})
 await page.keyboard.press('F1');await page.waitForSelector('dialog[open]')
 assert.equal(await page.locator('nav button').count(),4)
 await page.keyboard.press('Escape')
 for(let w of [390,320,768,1024]){
 await page.setViewportSize({width:w,height:850})
 assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
 if(w===390)await page.screenshot({path:'mobile.png',fullPage:true})
 }
 state=503;await page.click('#refresh');await page.waitForSelector('#status')
 assert.equal(await page.textContent('article b'),'—')
 console.log('OK interface')
 }finally{await b.close()}
})()
