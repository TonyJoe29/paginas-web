import * as T from 'three'
export function model(scene, split=0){
const cube=new T.BoxGeometry(), m=new T.Matrix4(), bins={}
const stone=0xd2c6b5, pale=0xfff3df, iron=0x413b33, wood=0xb27445, glass=0x405156
function box(x,y,z,a,b,c,col=stone,ang=0){
 m.makeRotationY(ang).scale(new T.Vector3(a,b,c)).setPosition(x,y,z)
 ;(bins[col]??=[]).push(m.clone())
}
let seed=53
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
box(0,-.24,0,180,.3,180,0xdad1c0)
box(0,-.08,0,32,.16,29)
for(let i=-15;i<=15;i++)box(i,.002,0,.009,.005,29,0x918880)
for(let i=-14;i<=14;i++)box(0,.002,i,32,.005,.009,0x918880)
for(const s of [-1,1]){
 const X=u=>s*u
 for(let f=0;f<4;f++){
 const y=f*(3.35+split)
 function B(x,h,z,a,b,c,col){box(X(x),y+h,z,a,b,c,col)}
 B(9,3.24,0,10,.22,21,pale)
 B(9,3.08,0,9.9,.13,20.9,0xa99b87)
 for(let j=0;j<=6;j++){
  let z=j*3.35-10.05
  for(let x of [4.45,12.85]) B(x,1.55,z,.29,3.1,.29)
  B(8.85,2.92,z,8.8,.32,.24)
  if(f||j<4) B(9.46,1.53,z,6.35,3.06,.14,pale)
  if(j==6)continue
  z+=1.675
  for(let x of [6.25,12.6]){
   B(x,1.47,z,.09,2.94,3.26,glass)
   for(let dz of [-1.55,0,1.55])B(x-.07,1.5,z+dz,.14,3,.065,iron)
   B(x,2.43,z,.2,.055,3.3,iron)
  }
  if(f){
   B(6.16,1.51,z-.63,.16,3.02,1.98,stone)
   B(6.05,1.22,z+1.03,.09,2.44,1.03,wood)
   B(6,1.96,z-.6,.18,.24,.46,iron)
   B(12.8,.37,z,.25,.74,3.35)
   for(let i=0;i<10;i++)B(13.37,1.55,z-1.53+i*.16+(j%2)*1.45,.34,3.1,.056,wood)
  }
 }
 for(let z of [-10.18,10.18]){
  B(8,1.52,z,3.85,3.04,.18,pale)
  B(11.37,1.5,z,2.86,3,.13,glass)
  for(let i=0;i<11;i++)B(10+i*.27,1.56,z*1.017,.046,3.12,.31,wood)
 }
 if(f){
  B(4.16,1,0,.078,.075,20.85,iron)
  B(4.16,.16,0,.05,.05,20.85,iron)
  for(let i=0;i<=148;i++)B(4.16,.56,i*.14-10.36,.026,.9,.026,iron)
 }
 if(f<3){
   for(let i=0;i<20;i++){
    let k=i%10
    B(i<10?4.95:6.48,(i+1)*.1675-.09,-10.6-(i<10?k:9-k)*.29,1.51,.18,.3,stone)
   }
   B(5.72,1.57,-14.14,3.1,.21,1.55)
   B(5.72,3.24,-10.43,3.1,.22,.25)
  }
 }
 for(let j=0;j<6;j++)for(let i=0;i<8;i++)box(X(9),13.45+3*split,j*3.35-9.8+i*.39,7,.2,.09,wood)
}
for(let f=1;f<=4;f++){
 let y=f*3.35+(f-1)*split
 box(0,y-.11,-8.85,8,.22,3.3,pale)
 if(f<4)for(let z of [-10.35,-7.3]){
  box(0,y+1,z,8,.07,.07,iron)
  for(let i=-28;i<=28;i++)box(i*.14,y+.49,z,.025,.98,.025,iron)
 }
}
function tree(x,z,h){
 box(x,h*.31,z,.12,h*.62,.12,0x655341)
 for(let j=0;j<24;j++){
 let a=rnd()*6.28,r=rnd()*h*.31,u=x+Math.cos(a)*r,v=z+Math.sin(a)*r,w=h*(.63+rnd()*.36)-r*.27
 let start=new T.Vector3(x,h*.44,z), end=new T.Vector3(u,w,v)
 let dir=end.clone().sub(start)
 m.makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize())).scale(new T.Vector3(.035,dir.length(),.035)).setPosition(start.lerp(end,.5))
 bins[0x655341].push(m.clone())
 for(let i=0;i<45;i++){
 let t=rnd()*6.28,d=rnd()*h*.17
 box(u+d*Math.cos(t),w+(rnd()-.5)*h*.18,v+d*Math.sin(t),.13,.032,.11,[0x938e63,0x73774e,0xb7ad76][i%3],t)
 }
 }
}
for(let z of [-3,4]){
 box(0,.22,z,3.65,.44,3.9,pale)
 box(0,.45,z,3.25,.05,3.5,0x787351)
 for(let i=0;i<12;i++)box(0,.48,z+1.45+i*.086,3.66,.065,.07,wood)
 tree(0,z,6.7)
}
for(let s of [-1,1])for(let i=0;i<6;i++)tree(s*(16+rnd()*4),i*6-14,6+rnd()*5)
for(let [col,ms] of Object.entries(bins)){
 const mesh=new T.InstancedMesh(cube,new T.MeshStandardMaterial({color:+col}),ms.length)
 ms.forEach((m,i)=>mesh.setMatrixAt(i,m))
 mesh.castShadow=mesh.receiveShadow=true
 scene.add(mesh)
}
}

