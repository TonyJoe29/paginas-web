import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'

const tipos={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.webp':'image/webp','.svg':'image/svg+xml'}
const server=createServer(async(req,res)=>{
  const ruta=req.url.split('?')[0]
  const file=ruta==='/'?'/index.html':ruta
  const tipo=tipos[extname(file)]
  if(req.method!=='GET'||!tipo||!/^\/(?:[\w-]+\/)*[\w-]+\.\w+$/.test(file)){
    res.writeHead(404).end()
    return
  }
  try {
    const body=await readFile('dist'+file)
    res.writeHead(200,{'Content-Type':tipo,'X-Content-Type-Options':'nosniff','Cache-Control':'private, max-age=60'})
    res.end(body)
  } catch {res.writeHead(404).end()}
})
server.listen(Number(process.env.WEB_TEST_PORT||0),'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/'
  if(process.send) process.send({url})
  else console.log(url)
})
process.on('disconnect',()=>server.close())
