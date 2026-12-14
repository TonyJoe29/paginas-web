const {chromium}=require(process.env.PLAYWRIGHT_PATH)
;(async()=>{
 const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage()
 page.on('console',m=>console.log(m.text()));page.on('pageerror',console.error)
 const fs=require('fs')
 await page.route('http://localhost/**',route=>{
 const file=new URL(route.request().url()).pathname.slice(1)
 if(!file)return route.fulfill({contentType:'text/html',body:'<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script><script type="module" src="/vista.mjs"></script>'})
 return fs.existsSync(file)?route.fulfill({path:file,contentType:'text/javascript'}):route.abort()
 })
 await page.goto('http://localhost/')
 for(let name of ['patio','conjunto','despiece']){
 const img=await page.evaluate(n=>window.render(n),name)
 require('fs').writeFileSync(name+'.jpg',Buffer.from(img.split(',')[1],'base64'))
 console.log(name)
 }
 }finally{await browser.close()}
})()
