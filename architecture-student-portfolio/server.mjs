import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {extname} from 'node:path'
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg'}
const s=createServer((req,res)=>{
 const file=req.url==='/'?'index.html':req.url.slice(1)
 try{
  if(req.method!=='GET'||!/^[-a-z0-9]+\.[a-z]+$/.test(file)||!types[extname(file)])throw Error()
  const data=readFileSync('dist/'+file)
  res.setHeader('Content-Type',types[extname(file)])
  res.end(data)
 }catch{res.writeHead(404).end()}
})
s.listen(Number(process.env.WEB_TEST_PORT||0),'127.0.0.1',()=>{
 const url='http://127.0.0.1:'+s.address().port+'/'
 if(process.send)process.send({url})
 else console.log(url)
})
