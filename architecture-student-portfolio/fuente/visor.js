import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {geometry,stone,wood,glass,floor,linen,iron} from './geometria.mjs'
import maps from './texturas.json'
import {projects} from './datos.mjs'

export async function viewer(root,index){
 const p=projects[index],frame=root.querySelector('.stage'),scene=new T.Scene()
 const canvas=document.createElement('canvas')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:location.hash==='#captura'})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 const loader=new T.TextureLoader()
 const textures=await Promise.all(maps.map(async(uri,i)=>{
  const t=await loader.loadAsync(uri)
  t.wrapS=t.wrapT=T.RepeatWrapping
  if(i%3===0)t.colorSpace=T.SRGBColorSpace
  return t
 }))
 const cube=new T.BoxGeometry(),leaf=new T.IcosahedronGeometry(.58,0)
 const groups=Array.from({length:p.levels.length+1},()=>new T.Group())
 const bins=new Map()
 for(const b of geometry(index)){
  const {x,y,z,w,h,d,color,kind,angle}=b
  let layer=Math.min(groups.length-1,Math.max(0,Math.floor((y+.32)/p.base)))
  if(index===1&&y>3.1)layer=1
  if(index===3&&y>3.6)layer=1
  if(kind==='hoja'||kind==='tronco')layer=0
  const key=[layer,color,kind].join('-')
  if(!bins.has(key))bins.set(key,{layer,color,kind,list:[]})
  bins.get(key).list.push(new T.Matrix4().makeRotationY(angle).scale(new T.Vector3(w,h,d)).setPosition(x,y,z))
 }
 const surfaces=[]
 for(const {layer,color,kind,list} of bins.values()){
  const material=new T.MeshStandardMaterial({color,roughness:.85})
  const slot=color===wood?3:color===stone||color===floor?0:color===0xa99b87?6:-1
  if(slot>=0){
   material.map=textures[slot];material.normalMap=textures[slot+2];material.roughnessMap=textures[slot+1]
   material.normalScale.set(.22,.22)
   material.color.setScalar(slot===3?1.18:1.96)
   material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
    vec3 vLocal=(instanceMatrix*vec4(position,1.)).xyz;
    vec2 uvPlane=abs(normal.y)>.9?vLocal.xz:abs(normal.x)>.9?vLocal.zy:vLocal.xy;
    vMapUv=uvPlane/${slot===0?'4.0':'2.0'};
    vNormalMapUv=vMapUv;
    vRoughnessMapUv=vMapUv;`)}
   material.customProgramCacheKey=()=>String(slot)
  }
  if(color===glass){material.transparent=true;material.opacity=.49;material.roughness=.21;material.depthWrite=false}
  const mesh=new T.InstancedMesh(kind==='hoja'?leaf:cube,material,list.length)
  list.forEach((m,i)=>mesh.setMatrixAt(i,m))
  mesh.receiveShadow=true
  mesh.castShadow=color!==glass&&kind!=='junta'
  groups[layer].add(mesh)
  if(kind==='hoja'||kind==='tronco')surfaces.push(mesh)
 }
 scene.add(...groups)
 const ambient=new T.HemisphereLight(0xfffaff,0xdacbc1,1.65)
 const sun=new T.DirectionalLight(0xfff1dc,2.45)
 sun.position.set(-19,32,19);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-25,top:26,near:.1,far:85})
 const res=matchMedia('(max-width:700px)').matches?1024:2048
 sun.shadow.mapSize.set(res,res);sun.shadow.normalBias=.02;sun.shadow.radius=3
 scene.add(sun,ambient)
 const sky=new T.Color(0xedeae3)
 let cam,ctrl,level=-1,mode='split',targetY=0,drawId=0,anim=0,delta=p.split,inside=false
  const mover=root.querySelector('#mover')
 let moving=false
 function panMode(on){
  moving=on&&!inside
  mover.hidden=inside
  mover.setAttribute('aria-pressed',String(moving))
  ctrl.mouseButtons.LEFT=moving?T.MOUSE.PAN:T.MOUSE.ROTATE
  ctrl.touches.ONE=moving?T.TOUCH.PAN:T.TOUCH.ROTATE
  ctrl.enablePan=!inside
  canvas.style.cursor=moving?'move':'grab'
  const labels=moving?['Mover a la izquierda','Mover a la derecha','Mover hacia arriba','Mover hacia abajo']:['Girar a la izquierda','Girar a la derecha','Vista superior','Bajar la vista']
  root.querySelectorAll('.tools button').forEach((button,i)=>{
   if(i>3)return
   button.textContent=(moving?'←→↑↓':'↶↷↑↓')[i]
   button.title=labels[i]
   button.setAttribute('aria-label',labels[i])
  })
 }
 mover.onclick=()=>panMode(!moving)
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 canvas.tabIndex=0
 canvas.setAttribute('aria-label','Modelo 3D de '+p.title+'. Flechas para girar, más y menos para zoom y cero para restablecer.')
 const draw=()=>{
  drawId=0
  renderer.render(scene,cam)
  canvas.dataset.centro=ctrl.target.toArray().map(v=>v.toFixed(3)).join(",")
  canvas.dataset.zoom=cam.zoom.toFixed(2)
  canvas.dataset.angulo=ctrl.getAzimuthalAngle().toFixed(3)
  canvas.dataset.triangulos=renderer.info.render.triangles
 }
 function request(){if(!drawId)drawId=requestAnimationFrame(draw)}
 function size(){
  const w=Math.max(1,frame.clientWidth),h=Math.max(1,frame.clientHeight),ratio=w/h
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2300000/(w*h))))
  renderer.setSize(w,h,false)
  if(inside)cam.aspect=ratio
  else{
   const half=Math.max(p.span*1.23/ratio,p.span*(level>=0?.83:1.16))*.5
   Object.assign(cam,{left:-half*ratio,right:half*ratio,top:half,bottom:-half})
  }
  cam.updateProjectionMatrix()
  request()
 }
 function camera(){
  ctrl?.dispose()
  inside=mode==='eye0'||mode==='eye1'
  scene.background=inside?sky:null
  ambient.intensity=inside?1.25:1.65
  sun.intensity=inside?3.8:2.45
  sun.position.set(inside?10:-19,inside?22:32,inside?24:19)
  cam=inside?new T.PerspectiveCamera(68,1,.06,180):new T.OrthographicCamera(-1,1,1,-1,.1,250)
  ctrl=new OrbitControls(cam,canvas)
  ctrl.enableDamping=false
  ctrl.minZoom=.45;ctrl.maxZoom=5
  panMode(false)
  ctrl.minPolarAngle=.025;ctrl.maxPolarAngle=Math.PI*.49
  if(inside){
   const [,pos,look]=p.views[Number(mode.at(-1))]
   const eye=new T.Vector3(...pos)
   cam.position.copy(eye)
   ctrl.target.copy(eye).lerp(new T.Vector3(...look),.002)
   ctrl.maxPolarAngle=Math.PI-.02
   ctrl.enablePan=false;ctrl.enableZoom=false;ctrl.rotateSpeed=-.32
   ctrl.touches.TWO=T.TOUCH.DOLLY_ROTATE
  }else{
   targetY=level>=0?level*p.base+p.base*.4:(p.bounds[2]+delta*(groups.length-1))*.5
   ctrl.target.set(0,targetY,0)
   cam.position.set(28,targetY+(level>=0?54:31),48)
   ctrl.zoomSpeed=.78
  }
  ctrl.update()
  ctrl.addEventListener('change',request)
  size()
 }
 function separate(v){
  delta=v
  groups.forEach((g,i)=>{g.position.y=v*i})
  if(!inside&&level<0){
   const y=(p.bounds[2]+v*(groups.length-1))*.5
   cam.position.y+=y-targetY;ctrl.target.y+=y-targetY;targetY=y
  }
  request()
 }
 function select(value,animate=true){
  cancelAnimationFrame(anim)
  const old=mode
  const transition=['split','whole'].includes(old)&&['split','whole'].includes(value)&&animate
  mode=value;level=mode.startsWith('f')?Number(mode.slice(1)):-1
  const dest=mode==='split'?p.split:0
  groups.forEach((g,i)=>g.visible=level===-1||level===i)
  surfaces.forEach(m=>m.visible=mode!=='split'&&level<0)
  if(transition&&reduced.matches){separate(dest)}else if(transition){
   const start=performance.now(),from=delta
   function tick(t){
    const u=reduced.matches?1:Math.min(1,Math.max(0,(t-start)/450))
    separate(from+(dest-from)*(1-(1-u)**3))
    if(u<1)anim=requestAnimationFrame(tick)
   }
   anim=requestAnimationFrame(tick)
  }else{
   delta=dest;camera();separate(dest)
  }
  root.dataset.mode=mode
  root.querySelectorAll('[data-mode]').forEach(el=>{if(el!==root)el.setAttribute('aria-pressed',String(el.dataset.mode===mode))})
  root.querySelector('.note').textContent=level>=0?p.notes[level]:inside?'Arrastra para mirar alrededor desde este punto. Usa + y − para cambiar el campo visual.':p.intro
  const docLevel=inside?p.views[Number(mode.at(-1))][3]||0:Math.max(level,0)
  root.querySelector('.sheetLink').href='#planta'+docLevel
  root.querySelector('.viewLabel').textContent=level>=0?p.levels[level]:inside?p.views[Number(mode.at(-1))][0]:mode==='split'?'Despiece':'Conjunto'
 }
 function zoom(factor){
  cam.zoom=T.MathUtils.clamp(cam.zoom*factor,inside?.7:.45,5);cam.updateProjectionMatrix();request()
 }
 function action(name){
  if(name==='reset'){select(mode,false);return}
  if(name==='plus'||name==='minus'){zoom(name==='plus'?1.22:1/1.22);return}
  if(moving){
   const {clientWidth:w,clientHeight:h}=frame
   ctrl.pan(({left:-1,right:1}[name]||0)*w*.1,({up:-1,down:1}[name]||0)*h*.1)
   return
  }
  const s=new T.Spherical().setFromVector3(cam.position.clone().sub(ctrl.target))
  s.theta+=({left:-.28,right:.28}[name]||0)
  s.phi=T.MathUtils.clamp(s.phi+({up:-.2,down:.2}[name]||0),ctrl.minPolarAngle,ctrl.maxPolarAngle)
  cam.position.setFromSpherical(s).add(ctrl.target);ctrl.update();request()
 }
 root.addEventListener('click',e=>{
  const el=e.target.closest('button')
  if(el?.dataset.mode)select(el.dataset.mode)
  if(el?.dataset.do)action(el.dataset.do)
 })
 canvas.addEventListener('keydown',e=>{
  const a={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'plus','=':'plus','-':'minus','0':'reset'}[e.key]
  if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();action(a)}
 })
 canvas.addEventListener('wheel',e=>{
  if(inside&&!e.ctrlKey){e.preventDefault();zoom(Math.exp(-e.deltaY*.0015))}
 },{passive:false})
 const pointers=new Map()
 let last=0
 canvas.addEventListener('pointerdown',e=>{pointers.set(e.pointerId,[e.clientX,e.clientY]);last=0})
 canvas.addEventListener('pointermove',e=>{
  if(!inside||!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  if(pointers.size===2){
   const [a,b]=pointers.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1])
   if(last&&d)zoom(d/last)
   last=d
  }
 })
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,e=>{pointers.delete(e.pointerId);last=0})
 select('split',false)
 draw()
 if(renderer.getContext().isContextLost())throw Error('WebGL no disponible')
 frame.append(canvas)
 root.classList.add('ready')
 new ResizeObserver(size).observe(frame)
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(anim);root.classList.remove('ready');root.classList.add('failed');root.querySelector(".viewLabel").textContent="Despiece";root.querySelector(".note").textContent=p.intro.split(".")[0]+". Consulta las láminas y las perspectivas."})
 canvas.addEventListener('webglcontextrestored',()=>{root.classList.remove('failed');root.classList.add('ready');select('split',false)})
}
