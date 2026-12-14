import * as T from '../estudio/node_modules/three/build/three.module.js'
import {model} from '../estudio/umbral.mjs'
import fs from 'node:fs'
const scene=new T.Scene()
model(scene)
let cut=[],back=[]
for (let mesh of scene.children){
 const c=mesh.material.color.getHex()
 if([0x918880,0x655341,0x938e63,0x73774e,0xb7ad76,0xdad1c0].includes(c))continue
 for(let i=0;i<mesh.count;i++){
 const m=new T.Matrix4();mesh.getMatrixAt(i,m)
 const b=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5)).applyMatrix4(m)
 if(b.min.z>1.5||b.max.z< -10.5)continue
 let x=b.min.x,y=-b.max.y,w=b.max.x-x,h=b.max.y-b.min.y
 const rect='<rect x="'+x.toFixed(3)+'" y="'+y.toFixed(3)+'" width="'+w.toFixed(3)+'" height="'+h.toFixed(3)+'"/>'
 if(b.max.z>=1.5)cut.push(rect)
 else back.push([b.max.z,rect])
 }
}
let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -14 32 14.5"><g stroke="#909392" fill="#151719" stroke-width=".027">'+back.sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join('')+'</g><g fill="#f0eee6">'+cut.join('')+'</g></svg>'
fs.writeFileSync(new URL('corte.svg',import.meta.url),svg)
