import {readFileSync,writeFileSync,cpSync,mkdirSync} from 'node:fs'
const read=f=>readFileSync('src/'+f,'utf8')
const bars=JSON.parse(read('catalogo.json'))
mkdirSync('dist',{recursive:true})
for(const file of ['img','lectura.css','estilo.css','tienda.js'])cpSync('src/'+file,'dist/'+file,{recursive:true})
const render=(template,p,i)=>template.replace(/@(\w+)@/g,(_,key)=>key==='i'?i:p[key])
const html=read('index.html').replace(/<!--serie-->([\s\S]*?)<!--fin-->/g,
  (_,t)=>bars.map((p,i)=>render(t,{...p,prioridad:i?'':'fetchpriority="high"',fuente:i?'data-srcset':'srcset'},i)).join(''))
writeFileSync('dist/index.html',html)