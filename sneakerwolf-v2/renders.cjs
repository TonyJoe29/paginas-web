const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const fs=require('fs')
;(async()=>{
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
await p.goto('http://127.0.0.1:8172/visor.js')
await p.addScriptTag({path:'sitio/visor.js'})
for(const name of ['calle','playa','noche']){
 const set=await p.evaluate(async name=>{
 const c=document.createElement('canvas');c.width=1080;c.height=840
 const v=await visor(c,name)
 const data=[[0,.14],[.73,.48],[0,-1.57]].map(([a,b])=>{v.draw(a,b);return c.toDataURL('image/webp',.94).split(',')[1]})
 v.dispose();return data
 },name)
 set.forEach((s,i)=>fs.writeFileSync('sitio/medios/'+name+i+'.webp',Buffer.from(s,'base64')))
}
}finally{await b.close()}
})()
