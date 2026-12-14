import * as T from 'three'
import {model} from './umbral.mjs'
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(1800,1200)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
window.render=name=>{
 const scene=new T.Scene(),split=name==='despiece'?3:0
 model(scene,split)
 scene.background=new T.Color(0xdce6e8)
 scene.fog=new T.FogExp2(0xeae6df,.009)
 scene.add(new T.HemisphereLight(0xfffaff,0xd6cfcb,1.68))
 const sun=new T.DirectionalLight(0xfff5e8,2.52)
 sun.position.set(14,26,12)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:.1,far:80})
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.normalBias=.023
 sun.shadow.radius=3
 scene.add(sun)
 let cam
 if(name==='patio'){
 cam=new T.PerspectiveCamera(68,1.5,.1,150)
 cam.position.set(-2.8,1.63,13)
 cam.lookAt(0,5,-3)
 }else{
 let h=split?24:18
 cam=new T.OrthographicCamera(-1.5*h,1.5*h,h,-h,.1,180)
 cam.position.set(26,split?42:30,50)
 cam.lookAt(0,split?11:6,0)
 scene.fog=null
 }
 renderer.render(scene,cam)
 return renderer.domElement.toDataURL('image/jpeg',.95)
}
