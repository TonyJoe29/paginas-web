import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {cronicas} from './contenido.mjs'
const rutas = JSON.parse(readFileSync('web.json')).rutas
const files = ['/index.html','/estilo.css', ...rutas.slice(1),...cronicas.map(c=>'/arte/'+c.imagen+'.svg')]
const assets = new Map(files.map(file=>[file,readFileSync('dist'+file)]))
const tipos = {html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',svg:'image/svg+xml'}
const server=createServer((req,res)=>{
  const [path]=req.url.split('?')
  const key=path==='/'?'/index.html':path
  if(req.method!=='GET'||!assets.has(key)) return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':tipos[key.split('.').pop()],'X-Content-Type-Options':'nosniff','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'})
  res.end(assets.get(key))
})
server.listen(Number(process.env.WEB_TEST_PORT??0),'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/'
  if(process.send)process.send({url})
  else console.log(url)
})
