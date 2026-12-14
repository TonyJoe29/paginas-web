const {chromium}=require(process.env.PLAYWRIGHT_PATH), fs=require('fs')
const {pathToFileURL}=require('url')
;(async()=>{
 const b=await chromium.launch()
 try{
 const p=await b.newPage()
 const data=[]
 for(const id of ['concrete','wood_floor','wood_textured_concrete'])for(const k of ['diff','rough','nor_gl']){
  const bytes=fs.readFileSync('investigacion/fuentes/'+id+'_'+k+'_1k.jpg')
  data.push(await p.evaluate(async uri=>{
   const img=new Image();img.src=uri;await img.decode()
   const c=document.createElement('canvas');c.width=c.height=256
   c.getContext('2d').drawImage(img,0,0,256,256)
   return c.toDataURL('image/webp',.84)
  },'data:image/jpeg;base64,'+bytes.toString('base64')))
 }
 fs.writeFileSync('fuente/texturas.json',JSON.stringify(data))
 }finally{await b.close()}
})()
