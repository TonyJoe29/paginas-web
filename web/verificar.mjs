import {fork,spawnSync,execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {once} from 'node:events'
import {mkdtempSync,readFileSync,writeFileSync,lstatSync,mkdirSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {delimiter} from 'node:path'
import {tmpdir} from 'node:os'
import {createHash,randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
import {archivos,validarRuta,revisarArchivo,revisarDist,validarEvidencia} from './controles.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const sitio=process.argv[2]
assert(/^[a-z0-9][a-z0-9-]*$/.test(sitio||''),'Indica una carpeta de sitio válida')
const origen=join(root,sitio)
assert(lstatSync(origen).isDirectory(),'Se requiere una carpeta real del catálogo')
const dir=mkdtempSync(join(tmpdir(),'web-'+sitio+'-'))
const evidencia=join(dir,'pruebas','evidencia')
const leer=p=>JSON.parse(readFileSync(p,'utf8'))
const registro={sitio,runId:randomUUID(),inicio:new Date().toISOString(),node:process.version,estado:'bloqueado',fase:'entradas'}
console.log('Directorio de ejecución',dir)
// No propagar claves de la terminal al compilador, servidor ni navegador.
const publico=/^(PATH|PATHEXT|SystemRoot|WINDIR|COMSPEC|HOME|USERPROFILE|LOCALAPPDATA|APPDATA|PROGRAMFILES|PROGRAMFILES\(X86\)|TEMP|TMP|TMPDIR|LANG|TZ|DISPLAY|PLAYWRIGHT_PATH|PLAYWRIGHT_BROWSERS_PATH)$/i
const entorno=Object.fromEntries(Object.entries(process.env).filter(([k])=>publico.test(k)))
entorno.NODE_PATH=[join(root,'node_modules'),join(origen,'node_modules')].join(delimiter)
function ejecutar(archivo,url){
  const r=spawnSync(process.execPath,[archivo],{cwd:dir,stdio:'inherit',timeout:180000,
    env:{...entorno,WEB_RUN_ID:registro.runId,WEB_TEST_URL:url||''}})
  if(r.error)throw r.error
  assert.equal(r.status,0,'Falló '+archivo)
}
let server
try{
  registro.revision=execFileSync('git',['rev-parse','--short','HEAD'],{cwd:root,encoding:'utf8'}).trim()
  assert(lstatSync(join(origen,'web.json')).isFile(),'Falta web.json regular')
  const cfg=leer(join(origen,'web.json'))
  assert.equal(cfg.modo,'demo-local')
  assert(cfg.rutas.length && cfg.rutas.every(r=>/^\/(?:[a-z0-9-]+\.html)?$/.test(r)),'Rutas esperadas inválidas')
  const hash=createHash('sha256')
  for(const entrada of ['web.json',...cfg.entradas]){
    let parent=origen
    for(const part of validarRuta(entrada).split('/')){
      parent=join(parent,part)
      assert(!lstatSync(parent).isSymbolicLink(),'Entrada enlazada')
    }
    for(const f of archivos(origen,entrada).sort()){
      validarRuta(f)
      assert(/\.(?:mjs|js|css|html|json|svg|webp|avif|png|jpg|woff2)$/.test(f),'Entrada fuera de los formatos previstos')
      const data=readFileSync(join(origen,f))
      revisarArchivo(f,/\.(mjs|js|css|html|json|svg)$/.test(f)?data.toString():'')
      hash.update(f+'\0'+data.length+'\0').update(data)
      mkdirSync(dirname(join(dir,f)),{recursive:true})
      writeFileSync(join(dir,f),data,{flag:'wx'})
    }
  }
  registro.huella=hash.digest('hex')
  registro.fase='compilación'
  ejecutar('build.mjs')
  registro.fase='paquete'
  registro.paquete=revisarDist(dir,cfg)
  registro.fase='servidor'
  server=fork(join(dir,'server.mjs'),[],{cwd:dir,env:{...entorno,WEB_TEST_PORT:'0'}})
  const [{url}]=await once(server,'message',{signal:AbortSignal.timeout(10000)})
  assert.match(url,/^http:\/\/127\.0\.0\.1:\d+\/$/)
  registro.fase='navegador'
  ejecutar('pruebas/browser.mjs',url)
  registro.fase='recorridos'
  ejecutar('pruebas/recorridos.mjs',url)
  registro.fase='evidencia'
  const report=leer(join(evidencia,'browser.json'))
  assert.equal(report.baseURL,url)
  assert.equal(report.runId,registro.runId)
  assert(Date.parse(report.fecha)>=Date.parse(registro.inicio),'Evidencia anterior')
  registro.mediciones=validarEvidencia(report,leer(join(evidencia,'recorridos.json')),cfg)
  registro.navegador=report.navegador
  registro.estado='controles automáticos superados'
}catch(error){
  registro.error=error.message.split('\n')[0]
  process.exitCode=1
}finally{
  server?.kill()
  registro.fin=new Date().toISOString()
  writeFileSync(join(dir,'resultado.json'),JSON.stringify(registro,null,2))
  console.log(registro)
}
