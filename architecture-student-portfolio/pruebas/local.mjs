import {createRequire} from 'node:module'
import fs from 'node:fs'
export const baseURL=process.env.WEB_TEST_URL,runId=process.env.WEB_RUN_ID
if(!/^http:\/\/127\.0\.0\.1:\d+\/$/.test(baseURL)||!runId)throw Error('Abrir desde web-verify')
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
export const launch=()=>chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
export const cfg=JSON.parse(fs.readFileSync('web.json'))
export const dir='pruebas/evidencia/'
fs.mkdirSync(dir,{recursive:true})
export function save(name,report){fs.writeFileSync(dir+name+'.json',JSON.stringify({baseURL,runId,fecha:new Date().toISOString(),...report},null,2))}
export async function context(browser,options={}){
 const c=await browser.newContext({baseURL,serviceWorkers:'block',...options})
 await c.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(baseURL)?r.continue():r.abort())
 return c
}
