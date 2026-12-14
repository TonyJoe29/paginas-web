import {model} from '../estudio/umbral.mjs'
import * as T from '../estudio/node_modules/three/build/three.module.js'
import fs from 'node:fs'
const scene=new T.Scene(),parts=[]
model(scene)
for(const mesh of scene.children){
 const c=mesh.material.color.getHex()
 if([0xdad1c0,0x918880,0x655341,0x938e63,0x73774e,0xb7ad76].includes(c))continue
 for(let i=0;i<mesh.count;i++){
 const m=new T.Matrix4();mesh.getMatrixAt(i,m)
 const {min,max}=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5)).applyMatrix4(m)
 parts.push({c,min,max})
 }
}
const f=n=>Number(n.toFixed(3))
function rect(x,z,w,h,fill){
 return '<rect x="'+f(x)+'" y="'+f(z)+'" width="'+f(w)+'" height="'+f(h)+'" fill="'+fill+'"/>'
}
function save(key,viewBox,body){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+viewBox+'"><g stroke="#c1c6c6" stroke-width=".05">'+body+'</g></svg>'
 fs.writeFileSync(new URL('medios/'+key+'.svg',import.meta.url),svg)
}
for(let n=0;n<4;n++){
 const y=n*3.35
 let behind=[],cut=[]
 for(const {min:a,max:b,c} of parts){
 if(a.y>y+1.15||b.y<y-.008||b.x-a.x>31)continue
 const solid=b.y>=y+1.15
 const ink=c===0x405156?'#667983':c===0xb27445?'#da9375':solid?'#ecede9':'#34383b'
 const mark=rect(a.x,a.z,b.x-a.x,b.z-a.z,ink)
 if(solid)cut.push(mark)
 else behind.push([b.y,mark])
 }
  if(n){
 for(const x of [-6.12,4.02])behind.push([y+.005,rect(x,-10.35,2.1,20.7,'#674b40')])
 behind.push([y+.005,rect(-4.02,-10.35,8.04,3.05,'#674b40')])
 }
 const line='<path d="M-15 1.5H15" stroke="#ee9972" stroke-width=".056" stroke-dasharray=".4 .2"/><g font-family="monospace" font-size=".94" fill="#ee9972" stroke="none"><text x="-16" y="1.8">A</text><text x="15.3" y="1.8">A</text></g>'
 save('p'+n,'-16.5 -15.5 33 28',behind.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')+cut.join('')+line)
}
const elev=parts.filter(p=>p.max.x-p.min.x<31).sort((a,b)=>a.max.z-b.max.z).map(({min:a,max:b,c})=>rect(a.x,-b.y,b.x-a.x,b.y-a.y,c===0xb27445?'#ba7c61':c===0x405156?'#101214':'#34383b'))
save('alzado','-15 -14 30 15',elev.join(''))
