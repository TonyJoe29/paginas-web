const {chromium}=require(process.env.PW),fs=require('fs'),{pathToFileURL}=require('url');
(async()=>{const browser=await chromium.launch(),p=await browser.newPage()
await p.goto(pathToFileURL('docs/bocetos.html').href)
for(const width of [920,320]){
await p.setViewportSize({width,height:600});await p.screenshot({path:'docs/gris'+width+'.jpg',fullPage:true})}
if(process.env.ARTE)for(const [name,id] of Object.entries({oscuro:'6d790',sal:'21b26',leche:'4e2ac',fundido:'484f5'})){
const dir=process.env.ARTE
await p.goto(pathToFileURL(dir+'/'+fs.readdirSync(dir).find(f=>f.startsWith('exec-'+id))).href)
for(const width of [560,1120]){
const data=await p.evaluate(async w=>{const i=document.images[0];await i.decode();let c=document.createElement('canvas');c.width=c.height=w;let x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,w,w);return c.toDataURL('image/webp',.84).split(',')[1]},width)
fs.writeFileSync('src/img/'+name+width+'.webp',Buffer.from(data,'base64'))}}
await browser.close()})()