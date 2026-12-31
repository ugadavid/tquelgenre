const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
 try{
 const p=await b.newPage()
 const data=JSON.parse(fs.readFileSync(process.argv[2]))
 await p.route('**/*',r=>{
 const u=new URL(r.request().url())
 if(u.pathname.endsWith('.php'))return r.fulfill({json:u.searchParams.get('action')==='session'?{connecte:true}:{...data,php:'8.4',ref:'test',utc:new Date().toISOString()}})
 const file=__dirname+'/../ftp/tqgirl'+u.pathname
 return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404})
 })
 await p.goto('https://example.test/admin/diagnostic/index.html')
 await p.locator('#dashboard').waitFor({timeout:3000})
 assert.equal(await p.locator('#report tr').count(),13)
 assert.match(await p.locator('#quote').textContent(),/foutu siphon/)
 console.log('OK diagnostic')
 }finally{await b.close()}
})()
