import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.avif':'image/avif','.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'}
const server=createServer(async(req,res)=>{
  const path=req.url.split('?')[0]
  const file=path==='/'?'/index.html':path
  const type=types[extname(file)]
  if(req.method!=='GET'||!type||!/^\/(medios\/)?[a-z0-9-]+\.[a-z]+$/.test(file)){
    res.writeHead(404).end();return
  }
  try{
    const body=await readFile('dist'+file)
    res.writeHead(200,{'Content-Type':type+(type.startsWith('text/')?'; charset=utf-8':''),
      'Content-Length':body.length,'Cache-Control':type.startsWith('image/')?'private,max-age=600':'no-cache',
      'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'})
    res.end(body)
  }catch{res.writeHead(404).end()}
})
server.listen(Number(process.env.WEB_TEST_PORT??8175),'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/'
  console.log(url)
  process.send?.({url})
})
