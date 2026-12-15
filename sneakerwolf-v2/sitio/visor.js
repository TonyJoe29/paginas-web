// Materials Variants Shoe © Shopify 2021 CC BY 4.0. La malla se transporta como RGB sin pérdida.
async function visor(canvas,acabado){
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true})
 if(!gl)throw Error('WebGL 2 no disponible')
 const program=gl.createProgram()
 function shader(type,code){
  const s=gl.createShader(type)
  gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+code)
  gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(program,s);gl.deleteShader(s)
 }
 shader(gl.VERTEX_SHADER,`
 in vec3 position, normal;
 in vec2 uv;
 out vec2 coord;
 out vec3 N,P;
 uniform vec2 angle,scale;
 void main(){
 vec2 c=cos(angle),s=sin(angle);
 mat3 rot=mat3(1,0,0,0,c.y,s.y,0,-s.y,c.y)*mat3(c.x,0,-s.x,0,1,0,s.x,0,c.x);
 N=rot*normal;
 P=rot*position;
 coord=uv;
 gl_Position=vec4(P.xy*scale,-P.z*.6,1.);
 }`)
 shader(gl.FRAGMENT_SHADER,`
 in vec2 coord;
 in vec3 N,P;
 uniform sampler2D colorMap,detail,orm;
 out vec4 outColor;
 void main(){
 vec3 n=normalize(N);
 vec3 a=dFdx(P), b=dFdy(P);
 vec2 u=dFdx(coord),v=dFdy(coord);
 vec3 x=cross(b,n),y=cross(n,a);
 vec3 t=x*u.x+y*v.x,j=x*u.y+y*v.y;
 float k=inversesqrt(max(1e-16,max(dot(t,t),dot(j,j))));
 vec3 m=texture(detail,coord).xyz*2.-1.;
 n=normalize(n*m.z+(t*m.x+j*m.y)*k);
 vec3 map=texture(orm,coord).rgb;
 vec3 light=normalize(vec3(-.45,.78,.65));
 float d=max(dot(n,light),0.);
 float spec=pow(max(dot(n,normalize(light+vec3(0.,0.,1.))),0.),mix(90.,10.,map.g));
 vec3 base=texture(colorMap,coord).rgb;
 vec3 rgb=base*(.74+.38*d+.09*n.y)*mix(.62,1.,map.r)+spec*(.14-.1*map.g);
 outColor=vec4(rgb,1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const [data,...maps]=await Promise.all(['malla.png',acabado+'.webp','normal.webp','ao.webp'].map(async file=>{
  const i=new Image();i.src='medios/'+file;await i.decode();return i
 }))
 const aux=document.createElement('canvas');aux.width=data.width;aux.height=data.height
 const ctx=aux.getContext('2d')
 ctx.drawImage(data,0,0)
 const rgba=ctx.getImageData(0,0,data.width,data.height).data
 const raw=new Uint8Array(705680)
 for(let i=0;i<raw.length;i++)raw[i]=rgba[i+Math.floor(i/3)]
 const buffers=[],textures=[]
 for(const [name,start,end,size] of [['normal',0,162480,3],['position',162480,324960,3],['uv',324960,433280,2],['',433280,705680]]){
  const type=name?gl.ARRAY_BUFFER:gl.ELEMENT_ARRAY_BUFFER
  const buf=gl.createBuffer();buffers.push(buf);gl.bindBuffer(type,buf);gl.bufferData(type,raw.subarray(start,end),gl.STATIC_DRAW)
  if(name){
   const attr=gl.getAttribLocation(program,name)
   gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,size,gl.FLOAT,false,0,0)
  }
 }
 maps.forEach((i,n)=>{
  const tex=gl.createTexture();textures.push(tex)
  gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.uniform1i(gl.getUniformLocation(program,['colorMap','detail','orm'][n]),n)
 })
 gl.enable(gl.DEPTH_TEST)
 const angle=gl.getUniformLocation(program,'angle'),scale=gl.getUniformLocation(program,'scale')
 function draw(yaw,pitch,zoom=1){
  const w=canvas.width,h=canvas.height
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  const s=.87*zoom*Math.min(1,1.5*h/w)
  gl.uniform2f(angle,yaw,pitch);gl.uniform2f(scale,s,s*w/h)
  gl.drawElements(gl.TRIANGLES,68100,gl.UNSIGNED_INT,0)
 }
 function dispose(){
  buffers.forEach(x=>gl.deleteBuffer(x));textures.forEach(x=>gl.deleteTexture(x));gl.deleteProgram(program)
 }
 return {draw,dispose}
}
