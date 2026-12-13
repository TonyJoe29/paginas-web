import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml'}
createServer(async(req,res)=>{
  const url=req.url.split('?')[0]
  const path=url==='/'?'/index.html':url
  const mime=types[extname(path)]
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('X-Frame-Options','DENY')
  res.setHeader('Referrer-Policy','no-referrer')
  try{
    if(req.method!=="GET" || !mime||!/^\/(img\/)?[a-zA-Z0-9_-]+\.[a-z]+$/.test(path)) throw Error()
    const data=await readFile('dist'+path)
    res.writeHead(200,{'Content-Type':mime}).end(data)
  }catch{
    res.writeHead(404,{'Content-Type':types['.html']}).end(await readFile('dist/404.html'))
  }
}).listen(Number(process.env.WEB_TEST_PORT ?? 4183),'127.0.0.1',function(){
  const url='http://127.0.0.1:'+this.address().port+'/'
  if(process.send) process.send({url})
  else console.log(url)
})

