import {copyFile, readFile, mkdir, readdir, writeFile} from 'node:fs/promises'
await mkdir('dist/img',{recursive:true})
const source = name => readFile('src/'+name,'utf8')
const html = await source('index.html')
if(html.split('<!--CASA-->').length !== 2) throw Error('Se requiere un marcador de residencia')
await writeFile('dist/index.html', html.replace('<!--CASA-->', await source('casa.html')))
for(const ext of ['css','js']){
  const name='main.'+ext
  await writeFile('dist/'+name, await source(name)+'\n'+await source('casa.'+ext))
}
for(const file of await readdir('img',{withFileTypes:true})){
  if(!file.isFile() || !/^[a-zA-Z0-9_-]+\.(webp|svg)$/.test(file.name)) throw Error('Imagen no admitida: '+file.name)
  await copyFile('img/'+file.name,'dist/img/'+file.name)
}
await writeFile('dist/404.html',`<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; connect-src 'none'">
<meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>404 · ESTRATO</title><link rel="stylesheet" href="/main.css"></head>
<body><main><h1>404 · Página no encontrada</h1><a href="/">Volver al inicio</a></main></body></html>`)

