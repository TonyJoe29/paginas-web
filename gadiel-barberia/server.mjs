import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
const files = new Map()
for (const [name, type] of Object.entries({
  'index.html':'text/html','estilo.css':'text/css','carta.js':'text/javascript',
  'oficio.svg':'image/svg+xml','peine.svg':'image/svg+xml'
})) files.set('/'+name, {type, data:readFileSync('dist/'+name)})
files.set('/', files.get('/index.html'))
const server = createServer((req,res) => {
  const file = files.get(req.url)
  if (req.method !== 'GET') return res.writeHead(405,{Allow:'GET'}).end()
  if (!file) return res.writeHead(404).end()
  res.writeHead(200, {'Content-Type':file.type+'; charset=utf-8',
    'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Cache-Control':'no-store'})
  res.end(file.data)
})
server.listen(Number(process.env.WEB_TEST_PORT ?? 4177),'127.0.0.1',()=>{
  const url = 'http://127.0.0.1:'+server.address().port+'/'
  if (process.send) process.send({url})
  else console.log(url)
})
