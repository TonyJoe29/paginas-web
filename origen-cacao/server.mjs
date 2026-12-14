import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',webp:'image/webp',svg:'image/svg+xml'}
const server=createServer((req,res)=>{
  const path=req.url==='/'?'/index.html':req.url
  if(req.method!=='GET'||!/^\/(img\/)?[a-z0-9-]+\.(html|css|js|webp|svg)$/.test(path))return res.writeHead(404).end()
  try{
    const file=readFileSync('dist'+path)
    res.writeHead(200,{'Content-Type':types[path.split('.').pop()],'X-Content-Type-Options':'nosniff'}).end(file)
  }catch{res.writeHead(404).end()}
})
server.listen(Number(process.env.WEB_TEST_PORT??4199),'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/'
  console.log(url)
  process.send?.({url})
})