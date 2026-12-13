import assert from 'node:assert/strict'
import {lstatSync,readFileSync,readdirSync} from 'node:fs'
import {join,extname} from 'node:path'

export function validarRuta(ruta){
  assert(typeof ruta==='string' && ruta.split('/').every(p=>/^[a-z0-9][a-z0-9_.-]*$/i.test(p) && !/^(node_modules|dist|evidencia)$/i.test(p)), 'Ruta de entrada no permitida')
  return ruta
}

export function revisarArchivo(nombre,contenido){
  assert(!/(^|[/.\-_])(env|credentials?|private|secret|contactos|clientes|backup)([.\-_]|$)/i.test(nombre),'Nombre reservado en la entrega')
  assert(!/-----BEGIN [A-Z ]*PRIVATE KEY-----|github_pat_[a-zA-Z0-9_]{20,}|gh[pousr]_[a-zA-Z0-9]{30,}|AKIA[A-Z0-9]{16}|(?:api[_-]?key|password|token)\s*[:=]\s*["'][^"']{8,}["']/i.test(contenido),'Posible credencial. Revisión privada necesaria')
}

export function archivos(base,ruta){
  const path=join(base,ruta)
  const info=lstatSync(path)
  assert(!info.isSymbolicLink(),'Enlace de archivos no permitido')
  if(info.isDirectory())return readdirSync(path).flatMap(f=>archivos(base,ruta+'/'+f))
  assert(info.isFile(),'Entrada no regular')
  return [ruta]
}

export function revisarHTML(html){
  const tags=html.match(/<meta\b[^>]*>/gi) || []
  const meta=tags.find(t=>/http-equiv=["']Content-Security-Policy["']/i.test(t))
  const policy=meta?.match(/content="([^"]+)"/i)?.[1].split(';').map(s=>s.trim())
  for(const regla of ["default-src 'self'","form-action 'none'","connect-src 'none'","object-src 'none'","base-uri 'none'"]){
    assert(policy?.includes(regla),'CSP de demo incompleta: '+regla)
  }
  assert(tags.some(t=>/name="robots"/i.test(t)&&/content="noindex\b/i.test(t)),'Falta noindex')
  assert(!/\b(?:src|action|formaction)\s*=\s*["']?\s*(?:https?:)?\/\//i.test(html),'Destino externo en demo')
}

export function revisarDist(base,cfg){
  const files=archivos(base,'dist')
  let codigo=0,imagen=0
  for(const file of files){
    assert(/^dist\/(?:[\w-]+\/)*[\w-]+\.(?:html|css|js|svg|webp|avif|png|jpg|woff2)$/.test(file),'Tipo no autorizado en dist')
    const ext=extname(file)
    const data=readFileSync(join(base,file))
    assert(data.length>0,'Archivo vacío')
    const texto=['.html','.css','.js','.svg'].includes(ext)?data.toString():''
    revisarArchivo(file,texto)
    if(ext==='.html')revisarHTML(texto)
    if(['.css','.js'].includes(ext))codigo+=data.length
    if(['.png','.jpg','.webp','.avif'].includes(ext))imagen=Math.max(imagen,data.length)
  }
  assert(codigo<=cfg.presupuesto.codigo && imagen<=cfg.presupuesto.imagen,'Exceso del presupuesto de activos')
  for(const ruta of cfg.rutas)assert(files.includes('dist'+(ruta==='/'?'/index.html':ruta)),'Falta una página')
  return {archivos:files.length,codigo,imagen}
}

export function validarEvidencia(report,suite,cfg){
  assert(report.runId && report.runId===suite.runId && report.baseURL===suite.baseURL,'Ejecuciones distintas')
  const checks=suite.checks
  assert.equal(report.errores.length,0,'Incidencias en navegador')
  assert(report.enlaces.length>0 && report.enlaces.every(x=>x.ok===true),'Enlaces sin validar')
  assert(cfg.recorridos.length>0 && cfg.recorridos.every(c=>checks.includes(c)) && new Set(checks).size===checks.length,'Faltan recorridos únicos')
  for(const ruta of cfg.rutas){
    for(const [width,js] of [[1440,true],[768,true],[390,true],[390,false]]){
      assert(report.enlaces.some(e=>e.width===width&&e.js===js),'Faltan enlaces por vista')
      const p=report.paginas.find(p=>p.ruta===ruta && p.width===width && p.js===js)
      assert(p && p.ancho<=width,'Falta una vista o hay desborde')
      if(js)assert(Number.isFinite(p.lcpMs)&&p.lcpMs>0&&p.lcpMs<=cfg.presupuesto.lcp&&Number.isFinite(p.cls)&&p.cls>=0&&p.cls<=cfg.presupuesto.cls,'Métrica ausente o superior al presupuesto')
    }
  }
  const mov=report.interacciones.find(t=>t.prueba==='Movimiento reducido')?.resultado
  assert(mov?.reduce===true && mov.fotogramas>1 && mov.activas.every(ms=>Number.isFinite(ms)&&ms<=100),'Movimiento reducido sin verificar')
  const mediciones=report.paginas.filter(p=>p.js)
  return {vistas:report.paginas.length,recorridos:checks.length,enlaces:report.enlaces.length,lcpMax:Math.max(...mediciones.map(p=>p.lcpMs)),clsMax:Math.max(...mediciones.map(p=>p.cls))}
}
