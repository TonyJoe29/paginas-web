const {chromium}=require(process.env.PLAYWRIGHT_PATH),fs=require('fs')
const dir='originales/pruebas/',pref=process.argv[2]||''
;(async()=>{
 const b=await chromium.launch()
 try{
 for(const [nombre,filas,columnas,tam,alto] of [['escritorio',['a1440','b1440','c1440'],['inicio','catalogo','ficha','bolsa'],355,440],['movil',['a390','b390','c390'],['inicio','catalogo','ficha','bolsa'],215,510],['portadas',['a','b','c'],['1440inicio','390inicio'],540,348],['texto',['a','b','c'],['320texto','768texto'],240,620]]){
 if(pref&&nombre==='texto')continue
 const portada=nombre==='portadas'
 const ancho=portada?709:(tam+8)*columnas.length+8
 const p=await b.newPage({viewport:{width:ancho,height:200}})
 await p.setContent('<style>body{margin:8px;background:#aba9a3;display:grid;grid-auto-rows:'+alto+'px;gap:8px;grid-template-columns:'+(portada?'540px 145px':'repeat('+columnas.length+',1fr)')+'}div{background:#faf9f6;max-height:'+alto+'px;overflow:hidden}img{display:block;width:100%}</style>'+filas.map(f=>columnas.map(c=>'<div><img src="data:image/jpeg;base64,'+fs.readFileSync(dir+pref+f+c+'.jpg').toString('base64')+'"></div>').join('')).join(''))
 await p.screenshot({path:dir+pref+nombre+'.jpg',fullPage:true,quality:94})
 await p.close()
 }
 }finally{await b.close()}
})()
