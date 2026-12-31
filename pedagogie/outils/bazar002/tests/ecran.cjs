const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']})
 try{
 let page=await b.newPage({viewport:{width:1280,height:875}}),state=401
 page.on('pageerror',err=>console.error(err))
 await page.route('**/*',route=>{
 let f=new URL(route.request().url()).pathname.split('/').pop()||'index.html'
 if(f==='api.php'){
 assert.equal(route.request().headers()['x-bazar'],'002')
 return route.fulfill({status:state,json:state===200?{time:'2026-12-31T08:30:00Z',items:['tables irl32_a','tables irl32_b','tables irl37_fiche','tables irl38_media','tables exemple','views irl32_vue','functions irl_graphie','procedures irl_test','events irl_event'].map(v=>{const [kind,object_name]=v.split(' ');return {kind,object_name}})}:{error:'Connexion requise'}})}
 const p=__dirname+'/../passage/admin/bazar/'+f
 return fs.existsSync(p)?route.fulfill({path:p}):route.fulfill({status:404})
 })
 await page.goto('https://exemple.test/admin/bazar/')
 await page.waitForSelector('#status a')
 state=200; await page.click('#refresh');await page.waitForSelector('#summary b')
 assert.equal(await page.textContent('#summary b'),'9')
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
 await page.click('article a')
 assert.equal(await page.textContent('.groups a[href="#tables/irl32"] b'),'2')
 assert.equal(await page.locator('.groups a').count(),4)
 await page.click('.groups a[href="#tables/irl32"]')
 await page.waitForSelector('#browse li')
 assert.deepEqual(await page.locator('#browse li').allTextContents(),['irl32_a','irl32_b','irl32_vue'])
 await page.click('.trail a')
 await page.click('.groups a[href="#tables/"]')
 assert.equal(await page.textContent('#browse li'),'exemple')
 await page.goBack();await page.waitForSelector('.groups')
 await page.click('.trail a')
 await page.click('article a[href="#triggers"]')
 await page.waitForSelector('#browse p')
 assert.match(await page.textContent('#browse p'),/Aucun/)
 await page.click('.trail a')
 state=503;await page.click('#refresh');await page.waitForSelector('#status')
 assert.equal(await page.textContent('article b'),'—')
 console.log('OK interface')
 }finally{await b.close()}
})()
