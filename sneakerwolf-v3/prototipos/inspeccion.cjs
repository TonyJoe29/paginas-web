const {chromium}=require(process.env.PLAYWRIGHT_PATH)
const {pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch()
 try{
 for(const width of [390,1440]){
 const p=await b.newPage({viewport:{width,height:480}})
 await p.goto(pathToFileURL('docs/creative/marca.html').href)
 await p.setContent('<base href="'+pathToFileURL('originales/').href+'"><style>body{margin:0;background:#faf9f6}header{display:flex;gap:12px;align-items:center}header img{width:58px}header img:first-child{width:75px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr))}main img{width:100%}</style>'+['header','main'].map(t=>'<'+t+'>'+['perfil','Cwi24tVOUPB','DD8WR1Op06-','DGEI2YjymW9','DFOaIzSSswX'].slice(t==='main'?1:0).map(f=>'<img src="'+f+'.jpg">').join('')+'</'+t+'>').join(''))
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 await p.screenshot({path:'originales/pruebas/activos'+width+'.jpg',quality:92,fullPage:true})
 }
 }finally{await b.close()}
})()
