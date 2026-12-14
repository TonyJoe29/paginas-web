const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const {pathToFileURL}=require('url'),path=require('path'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
try{
for(const [i,key] of ['umbral','casa-patio','interseccion','horizonte'].entries()){
 const p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
 p.on('pageerror',console.error)
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,260))})
 await p.goto(pathToFileURL(path.resolve('dist',i?key+'.html':'index.html')).href+'#captura')
 await p.waitForSelector('canvas',{timeout:12000})
 await p.screenshot({path:'evidencia/'+key+'-previo.jpg'})
 for(const mode of ['split','eye0','eye1']){
  const shot=await p.evaluate(async mode=>{
   document.querySelector('button[data-mode="'+mode+'"]').click()
   const stage=document.querySelector('.stage')
   stage.style.width='1620px';stage.style.height='1080px'
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))
   return document.querySelector('canvas').toDataURL('image/webp',.93)
  },mode)
  const buf=Buffer.from(shot.split(',')[1],'base64')
  if(buf.length<15000)throw Error('Vista vacía')
  fs.writeFileSync('publico/'+key+(mode==='split'?'':'-v'+mode.at(-1))+'.webp',buf)
  console.log(key,mode,buf.length)
 }
 await p.close()
}
}finally{await b.close()}
})()
