import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
const files = new Map(['index.html','estilo.css','app.js','anton.woff2','camaron.svg'].map(f=>['/'+f,readFileSync('dist/'+f)]))
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',woff2:'font/woff2',svg:'image/svg+xml'}
const server=createServer((req,res)=>{
  const path=req.url==='/'?'/index.html':req.url
  if(req.method!=='GET'||!files.has(path))return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':types[path.split('.').pop()],'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}).end(files.get(path))
})
server.listen(Number(process.env.WEB_TEST_PORT||0),'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/'
  console.log(url)
  process.send?.({url})
})
