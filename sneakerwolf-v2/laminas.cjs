const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const {pathToFileURL}=require('node:url')
const dir='docs/creative/pruebas/'
;(async()=>{
const browser=await chromium.launch()
for(const width of [1440,390]){
 const w=width===390?230:380
 const p=await browser.newPage({viewport:{width:w*4+50,height:500}})
 const prefix=process.argv[2]||''
 await p.setContent('<style>body{margin:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px;background:#444}img{width:100%}</style>'+Array.from('abc',r=>['inicio','catalogo','ficha','bolsa'].map(n=>'<img src="data:image/jpeg;base64,'+require('fs').readFileSync(dir+prefix+r+width+'-'+n+'.jpg').toString('base64')+'">').join('')).join(''))
 await p.screenshot({path:dir+prefix+'rutas-'+width+'.jpg',quality:92,fullPage:true})
}
const p=await browser.newPage({viewport:{width:960,height:680}})
await p.setContent('<style>body{display:flex;margin:0}img{width:16%;object-fit:contain;align-self:start}</style>'+['a','b','c'].flatMap(r=>[320,768].map(w=>'<img src="data:image/jpeg;base64,'+require('fs').readFileSync(dir+r+w+'-texto.jpg').toString('base64')+'">')).join(''))
await p.screenshot({path:dir+'texto.jpg',fullPage:true})
await browser.close()})()
