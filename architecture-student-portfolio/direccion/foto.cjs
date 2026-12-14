const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:1600,height:1100},deviceScaleFactor:1.5})
 p.on('pageerror',e=>console.error(e));p.on('console',m=>console.log(m.text()))
 await p.route('**/*',r=>{
 const u=new URL(r.request().url())
 if(u.origin!=='http://localhost')return r.abort()
 const file=path.resolve(root,'.'+u.pathname)
 if(file===root)return r.fulfill({contentType:'text/html',body:'<script type="importmap">{"imports":{"three":"/estudio/node_modules/three/build/three.module.js"}}</script><script type="module" src="/marca/luz.mjs"></script>'})
 return file.startsWith(root+path.sep)&&fs.existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()
 })

 await p.setContent('<img src=http://localhost/investigacion/fuentes/malecon.jpg>')
 for(const [w,h] of [[1440,680],[390,520]]){
 await p.setViewportSize({width:w,height:h})
 await p.evaluate(()=>document.querySelector('img').style='position:fixed;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% 48%;max-width:none;max-height:none')
 await p.screenshot({path:path.join(__dirname,'pruebas/foto-'+w+'.jpg'),quality:90,scale:'css'})
 }
 }finally{await b.close()}
})()
