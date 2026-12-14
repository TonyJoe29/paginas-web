// Transcodificación local. Conservar los originales y sus proporciones.
import {createRequire} from 'node:module'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright')
const base='docs/creative/v2/'
const browser=await chromium.launch()
mkdirSync('medios',{recursive:true})
try{
 const p=await browser.newPage()
 for(const f of JSON.parse(readFileSync(base+'inventario.json'))){
  const path=base+f.archivo
  if(createHash('sha256').update(readFileSync(path)).digest('hex')!==f.sha256)throw Error(path)
  await p.goto(pathToFileURL(path).href)
  const principal=['P01','P04','P61','P03','P20','P27','P24','P08','P11'].includes(f.id)
  for(const [tag,width,limit] of principal?[['s',480,37000],['m',960,156000],['l',1600,294000]]:[['s',480,37000],['m',960,106000]]){
   const data=await p.evaluate(async({width,limit})=>{
    const img=document.images[0],c=document.createElement('canvas')
    await img.decode()
    c.width=Math.min(width,img.naturalWidth,Math.round(width*1.14*img.naturalWidth/img.naturalHeight))
    c.height=Math.round(img.naturalHeight*c.width/img.naturalWidth)
    const ctx=c.getContext('2d')
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(img,0,0,c.width,c.height)
    for(let q=90;q>=2;q-=4){
     const raw=c.toDataURL('image/webp',q/100).split(',')[1]
     if(raw.length*.75<=limit)return raw
    }
    throw Error('Fotografía fuera de presupuesto')
   },{width,limit})
   writeFileSync('medios/'+f.id+'-'+tag+'.webp',Buffer.from(data,'base64'))
  }
 }
}finally{await browser.close()}
