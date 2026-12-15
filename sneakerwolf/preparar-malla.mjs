// Textura de datos RGB sin pérdida. CC BY 3.0, Sneaker de Artec Group inc.
// Una trama para atributos de vértices y caras, sin filas de alineación en origen.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,deflateSync,crc32} from 'node:zlib'
const source=gunzipSync(readFileSync('prototipos/medios/par.gz'))
const n=415815*16
const pixels=Buffer.alloc(n+2415870*3)
source.copy(pixels,0,0,n)
let prev=0
for(let i=0;i<2415870;i++){
  const index=source.readUInt32LE(n+i*4)
  if(index>=415815)throw Error('Índice incorrecto')
  pixels.writeIntLE(index-prev,n+i*3,3)
  prev=index
}
const width=2048, stride=width*3, height=Math.ceil(pixels.length/stride)
const rows=Buffer.alloc(height*(stride+1))
for(let y=0;y<height;y++)pixels.copy(rows,y*(stride+1)+1,y*stride,(y+1)*stride)
function u32(n){const b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
function chunk(tag,data){
  const c=Buffer.concat([Buffer.from(tag),data])
  return Buffer.concat([u32(data.length),c,u32(crc32(c))])
}
const header=Buffer.concat([u32(width),u32(height),Buffer.from([8,2,0,0,0])])
const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),
  chunk('IDAT',deflateSync(rows,{level:9})),chunk('IEND',Buffer.alloc(0))])
writeFileSync('sitio/medios/malla.png',png)
console.log({width,height,bytes:png.length})

