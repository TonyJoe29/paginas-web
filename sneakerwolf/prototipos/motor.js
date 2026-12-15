// Escaneo Sneaker © Artec Group inc., CC BY 3.0. Ver medios/licencia.txt.
async function visor(canvas) {
  const gl = canvas.getContext('webgl2',{antialias:true,alpha:true})
  if (!gl) throw Error('WebGL 2 no disponible')
  const photo = new Image()
  photo.src='medios/tejido.jpg'
  const res=await fetch('medios/par.gz')
  if(!res.ok) throw Error('Falta la malla')
  const data=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  await photo.decode()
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
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
  const indices=new Uint32Array(data,N*16)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,photo)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.enable(gl.DEPTH_TEST)
  const view=gl.getUniformLocation(program,'view')
  return (a,b,zoom=1)=>{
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
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0)
  }
}

