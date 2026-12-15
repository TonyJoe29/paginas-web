const fs=require('node:fs'),{deflateSync,crc32}=require('node:zlib'),{chromium}=require(process.env.PLAYWRIGHT_PATH)
const glb=fs.readFileSync('fuentes/modelo.glb'),length=glb.readUInt32LE(12)
const doc=JSON.parse(glb.subarray(20,20+length)),bin=glb.subarray(28+length)
const pixels=bin.subarray(0,doc.bufferViews[4].byteOffset)
for(let i=433280;i<705680;i+=4)if(pixels.readUInt32LE(i)>=13540)throw Error('Índice fuera de rango')
const width=512,stride=width*3,height=Math.ceil(pixels.length/stride)
const rows=Buffer.alloc(height*(stride+1))
for(let y=0;y<height;y++)pixels.copy(rows,y*(stride+1)+1,y*stride,(y+1)*stride)
function u32(n){const b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
function chunk(tag,data){
 const c=Buffer.concat([Buffer.from(tag),data])
 return Buffer.concat([u32(data.length),c,u32(crc32(c))])
}
const header=Buffer.concat([u32(width),u32(height),Buffer.from([8,2,0,0,0])])
const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',deflateSync(rows)),chunk('IEND',Buffer.alloc(0))])
fs.writeFileSync('sitio/medios/malla.png',png)
;(async()=>{
 const b=await chromium.launch()
 try{
 const p=await b.newPage()
 async function pack(name,data,limit=1254){
 const result=await p.evaluate(async({url,limit})=>{
 const i=new Image();i.src=url;await i.decode()
 const c=document.createElement('canvas'),scale=Math.min(1,limit/i.width)
 c.width=Math.round(i.width*scale);c.height=Math.round(i.height*scale)
 const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height)
 return c.toDataURL('image/webp',.91).split(',')[1]
 },{url:'data:image/'+(data[0]===137?'png':'jpeg')+';base64,'+data.toString('base64'),limit})
 fs.writeFileSync('sitio/medios/'+name+'.webp',Buffer.from(result,'base64'))
 }
 for(const [i,name] of ['ao','noche','normal','playa','calle'].entries()){
 const v=doc.bufferViews[i+4]
 await pack(name,bin.subarray(v.byteOffset,v.byteOffset+v.byteLength),1536)
 }
 for(const n of ['campana','ropa','reverso'])await pack(n,fs.readFileSync('fuentes/'+n+'.png'))
 for(const n of ['a11.png','a12.jpg','d1.jpg','c5.jpg','h1.jpg','f3.jpg'])await pack(n.split('.')[0],fs.readFileSync('prototipos/medios/'+n))
 }finally{await b.close()}
})()

