import { createServer } from 'node:http'
import { readFileSync, readdirSync } from 'node:fs'
import { extname } from 'node:path'

const tipos = {'.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.jpg':'image/jpeg'}
const archivos = new Map()
for (const dir of ['', 'fotos/']) {
  for (const nombre of readdirSync('dist/' + dir)) {
    if (Object.hasOwn(tipos, extname(nombre))) {
      archivos.set('/' + dir + nombre, readFileSync('dist/' + dir + nombre))
    }
  }
}
const servidor = createServer((req, res) => {
  const ruta = req.url === '/' ? '/index.html' : req.url
  if (req.method !== 'GET' || !archivos.has(ruta)) return res.writeHead(404).end()
  res.writeHead(200, {'Content-Type': tipos[extname(ruta)], 'X-Content-Type-Options':'nosniff'})
  res.end(archivos.get(ruta))
})
servidor.listen(Number(process.env.WEB_TEST_PORT || 0), '127.0.0.1', () => {
  const url = 'http://127.0.0.1:' + servidor.address().port + '/'
  if (process.send) process.send({url})
  else console.log(url)
})
