import * as T from 'three'
import {model} from '../estudio/umbral.mjs'
const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
r.setSize(1500,1140)
r.shadowMap.enabled=true
r.shadowMap.type=T.PCFShadowMap
const loader=new T.TextureLoader()
async function pbr(id){
 const maps=await Promise.all(['diff','rough','nor_gl'].map(key=>loader.loadAsync('/investigacion/fuentes/'+id+'_'+key+'_1k.jpg')))
 maps.forEach(t=>{t.wrapS=t.wrapT=T.RepeatWrapping})
 maps[0].colorSpace=T.SRGBColorSpace
 const m=new T.MeshStandardMaterial({map:maps[0],roughnessMap:maps[1],normalMap:maps[2],normalScale:new T.Vector2(.36,.36)})
 m.color.setScalar(id==='wood_floor'?1.05:1.86)
 m.onBeforeCompile=s=>{
 s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
 vec3 pos=(instanceMatrix*vec4(position,1.)).xyz;
 vec2 local=abs(normal.y)>.9?pos.xz:abs(normal.x)>.9?pos.zy:pos.xy;
 vMapUv=local/${id==='concrete'?'4.0':'2.0'};
 vNormalMapUv=vMapUv;
 vRoughnessMapUv=vMapUv;`)
 }
 m.customProgramCacheKey=()=>id
 return m
}
window.render=async name=>{
 const ax=name!=='pasarela'
 const scene=new T.Scene()
 model(scene,0)
 const [concrete,wood,wall]=await Promise.all(['concrete','wood_floor','wood_textured_concrete'].map(pbr))
 for(const obj of scene.children){
 const c=obj.material.color.getHex()
 if(ax){
 if([0xdad1c0,0x918880,0x655341,0x938e63,0x73774e,0xb7ad76].includes(c))obj.visible=false
 if(c===0xd2c6b5){const m=new T.Matrix4();obj.setMatrixAt(0,m.makeScale(29,.26,30).setPosition(0,-.13,0))}
 if(name.startsWith('n')){
  const m=new T.Matrix4()
  for(let i=0;i<obj.count;i++){
   obj.getMatrixAt(i,m)
   const layer=Math.max(0,Math.floor((m.elements[13]+.32)/3.35))
   if((name==="n3" ? Math.min(3,layer) : layer)!==Number(name[1]))obj.setMatrixAt(i,m.makeScale(0,0,0))
  }
 }
 obj.material.color.setHex(c===0x405156?0x626567:c===0x413b33?0x353637:c===0xb27445?0x996951:0xe2dfd8)
 }else{
 if(c===0xd2c6b5)obj.material=concrete
 if(c===0xb27445)obj.material=wood
 if(c===0xa99b87)obj.material=wall
 if(c===0x405156)obj.material.color.setHex(0x464a4c)
 }
 }
 if(!ax){
  const trees=scene.children.filter(o=>[0x655341,0x938e63,0x73774e,0xb7ad76].includes(o.material.color.getHex()))
  for(const o of trees){
   if(o.material.color.getHex()!==0x655341){
    o.geometry=new T.SphereGeometry(.55,5,3)
    const m=new T.Matrix4()
    for(let i=0;i<o.count;i++){
     o.getMatrixAt(i,m)
     m.multiply(new T.Matrix4().makeRotationZ(i*1.72))
     o.setMatrixAt(i,m)
    }
   }
   const tree=o.clone()
   tree.position.set(0,0,-34)
   tree.rotation.y=Math.PI/2
   scene.add(tree)
  }
 }
 scene.background=ax?null:new T.Color(0xe5e3dc)
 scene.add(new T.HemisphereLight(0xf3f6ff,0xddd1bc,ax?1.7:1.03))
 const sun=new T.DirectionalLight(0xfff2dc,ax?2.35:4.2)
 sun.position.set(ax?-18:10,ax?32:21,ax?18:24)
 sun.castShadow=true
 const h=ax?27:15
 Object.assign(sun.shadow.camera,{left:-h,right:h,bottom:-h,top:h,near:.1,far:80})
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.normalBias=.016
 sun.shadow.radius=3
 scene.add(sun)
 const cam=ax?new T.OrthographicCamera(-23,23,17.48,-17.48,.1,200):new T.PerspectiveCamera(66,1500/1140,.1,150)
 if(ax){
 cam.position.set(24,33,44);cam.lookAt(0,6.7,0)
 }else{
 cam.position.set(5.25,8.3,8.9);cam.lookAt(1,7,-4)

 }
 r.render(scene,cam)
 return r.domElement.toDataURL('image/webp',.94)
}
