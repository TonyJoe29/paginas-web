import {createRequire} from 'node:module'
import {join} from 'node:path'
const require=createRequire(import.meta.url)
function resolver(){
  if(process.env.PLAYWRIGHT_PATH) return require.resolve(process.env.PLAYWRIGHT_PATH)
  try {return require.resolve('playwright')}
  catch {
    if(process.env.LOCALAPPDATA){
      const cache=join(process.env.LOCALAPPDATA,'npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright')
      try {return require.resolve(cache)} catch {}
    }
    throw Error('Falta Playwright. Define PLAYWRIGHT_PATH con la ruta del módulo instalado.')
  }
}
export const {chromium}=require(resolver())
