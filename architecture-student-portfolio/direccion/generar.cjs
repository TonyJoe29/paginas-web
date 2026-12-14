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
 if(file===root)return r.fulfill({contentType:'text/html',body:'<script type="importmap">{"imports":{"three":"/estudio/node_modules/three/build/three.module.js"}}</script><script type="module" src="/direccion/vistas.mjs"></script>'})
 return file.startsWith(root+path.sep)&&fs.existsSync(file)?r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.abort()
 })
 if(!process.argv.includes('tableros')){
 await p.goto('http://localhost/')
 for(let name of ['n0','n1','n2','n3','n3abierto','pasarela','modelo']){
 const img=await p.evaluate(n=>window.render(n),name)
 if(img.length<9500)throw Error('Comprobar WebGL')
 fs.writeFileSync(path.join(__dirname,'medios/'+name+'.webp'),Buffer.from(img.split(',')[1],'base64'))
 console.log(name)
 }
 }
 }finally{await b.close()}
})()
