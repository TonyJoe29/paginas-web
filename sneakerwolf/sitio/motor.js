// Cada píxel RGB conserva tres bytes exactos. El canal alfa del lienzo se descarta.
async function geometria(){
  const map=new Image()
  map.src='medios/malla.png'
  await map.decode()
  const c=document.createElement('canvas')
  c.width=map.width;c.height=map.height
  const ctx=c.getContext('2d')
  ctx.drawImage(map,0,0)
  const rgba=ctx.getImageData(0,0,c.width,c.height).data
  c.width=0
  const offset=415815*16
  const data=new ArrayBuffer(offset+2415870*4)
  const attr=new Uint8Array(data,0,offset)
  for(let i=0;i<offset;i++)attr[i]=rgba[i+Math.floor(i/3)]
  const indices=new Uint32Array(data,offset)
  let prev=0
  for(let i=0,k=offset/3*4;i<indices.length;i++,k+=4){
    const delta=(rgba[k]|rgba[k+1]<<8|rgba[k+2]<<16)<<8>>8
    prev+=delta
    if(prev<0||prev>=415815)throw Error('Malla inválida')
    indices[i]=prev
  }
  return data
}
// Durante el giro agrupamos vértices cercanos, salvo en los bordes de las
// islas UV. Una arista de borde deja un vecino sin pareja en la suma.
function mallaDeGiro(data,n,indices){
  const pos=new Int16Array(data,0,n*3)
  const border=new Int32Array(n)
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2]
    border[a]+=b-c;border[b]+=c-a;border[c]+=a-b
  }
  // Fusionar únicamente vecinos de la misma isla y celda. Así no se
  // interpola entre zonas no contiguas del atlas en suela y costuras.
  const cell=new Uint32Array(n)
  const vertex=new Uint32Array(n)
  for(let i=0;i<n;i++){
    const x=(pos[i*3]+32768)>>9,y=(pos[i*3+1]+32768)>>9,z=(pos[i*3+2]+32768)>>9
    cell[i]=x+128*(y+128*z)
    vertex[i]=i
  }
  function root(a){
    while(vertex[a]!==a){vertex[a]=vertex[vertex[a]];a=vertex[a]}
    return a
  }
  function join(a,b){
    if(!border[a]&&!border[b]&&cell[a]===cell[b])vertex[root(b)]=root(a)
  }
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2]
    join(a,b);join(b,c);join(c,a)
  }
  for(let i=0;i<n;i++)vertex[i]=root(i)
  const out=new Uint32Array(indices.length)
  let size=0
  for(let i=0;i<indices.length;i+=3){
    const a=vertex[indices[i]],b=vertex[indices[i+1]],c=vertex[indices[i+2]]
    if(a!==b&&a!==c&&b!==c){out[size++]=a;out[size++]=b;out[size++]=c}
  }
  return out.subarray(0,size)
}
// Escaneo Sneaker © Artec Group inc., CC BY 3.0. Ver prototipos/medios/licencia.txt.
async function visor(canvas) {
  const gl = canvas.getContext('webgl2',{antialias:true,alpha:true})
  if (!gl) throw Error('WebGL 2 no disponible')
  const photo = new Image()
  photo.src='medios/tejido.jpg'
  const [data]=await Promise.all([geometria(),photo.decode()])
  const program=gl.createProgram()
  function shader(type,src){
    const s=gl.createShader(type)
    gl.shaderSource(s,'#version 300 es\n'+src)
    gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
    gl.attachShader(program,s)
  }
  shader(gl.VERTEX_SHADER,`
    layout(location=0) in vec3 p;
    layout(location=1) in vec3 n;
    layout(location=2) in vec2 t;
    uniform vec4 view;
    out vec3 normal;
    out vec2 uv;
    void main(){
      float a=view.x,b=view.y;
      mat3 turn=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
      mat3 tilt=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
      mat3 r=tilt*turn;
      vec3 q=r*p;
      gl_Position=vec4(q.xy*view.zw,-q.z*.5,1.);
      normal=r*n;
      uv=vec2(t.x,1.-t.y);
    }`)
  shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    in vec3 normal;
    in vec2 uv;
    uniform sampler2D imageMap;
    out vec4 color;
    void main(){
      vec3 n=normalize(normal);
      float l=.81+.27*max(0.,dot(n,normalize(vec3(-.4,.8,.6))))+.06*n.y;
      color=vec4(texture(imageMap,uv).rgb*l,1.);
    }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Error de programa')
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  const N=415815
  gl.bufferData(gl.ARRAY_BUFFER,new Int16Array(data,0,N*8),gl.STATIC_DRAW)
  ;[0,6,12].forEach((offset,i)=>{
    gl.enableVertexAttribArray(i)
    gl.vertexAttribPointer(i,i===2?2:3,gl.SHORT,true,0,N*offset)
  })
  const indices=new Uint32Array(data,N*16)
  function elementos(arr){
    const buffer=gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,arr,gl.STATIC_DRAW)
    return {buffer,count:arr.length}
  }
  const full=elementos(indices),preview=elementos(mallaDeGiro(data,N,indices))
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,photo)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.enable(gl.DEPTH_TEST)
  const view=gl.getUniformLocation(program,'view')
  return (a,b,zoom=1,moving=false)=>{
    const d=Math.min(devicePixelRatio,1.6,1500/canvas.clientWidth)
    const w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d)
    if(!w||!h)return
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h)
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    const cross=Math.abs(Math.sin(a)*Math.sin(b))
    // Al inclinar la punta hacia arriba, deja sitio para toda la longitud.
    const size=Math.min(w*.95,h*1.68,h*.97/(.56+.66*cross))*zoom
    gl.uniform4f(view,a,b,size/w,size/h)
    const mesh=moving?preview:full
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.buffer)
    gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_INT,0)
  }
}



