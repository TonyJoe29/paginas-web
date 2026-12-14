import { mkdirSync, copyFileSync } from 'node:fs'
mkdirSync('dist', {recursive:true})
for (const name of ['index.html','estilo.css','carta.js','oficio.svg','peine.svg']) {
  copyFileSync('sitio/'+name,'dist/'+name)
}
