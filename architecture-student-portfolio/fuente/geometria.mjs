/* Unidades en metros de proyecto. Ejes X transversal, Y vertical, Z hacia el acceso. */
export const stone=0xcdc3b4,pale=0xf3ebdf,iron=0x454346,wood=0xaf7048,glass=0x53646a,
 floor=0xc1b6a4,brick=0xb86e51,leaf=0x818058,trunk=0x68513c,linen=0xe1dbcb
export function geometry(id){
 const parts=[]
 const box=(x,y,z,w,h,d,color=stone,angle=0,kind='obra')=>{
  // Cortar soportes y paños continuos en el plano de la entreplanta.
  if(id===2 && y-h/2<4 && y+h/2>4.2 && h>4){
   const start=y-h/2,end=y+h/2
   parts.push({x,y:(start+4.2)/2,z,w,h:4.2-start,d,color,angle,kind})
   parts.push({x,y:(end+4.2)/2,z,w,h:end-4.2,d,color,angle,kind})
  }else parts.push({x,y,z,w,h,d,color,angle,kind})
 }
 function tree(x,z,H){
  box(x,H*.36,z,.105,H*.72,.105,trunk,0,'tronco')
  for(let j=0;j<65;j++){
   const a=2.4*j,r=H*.215*Math.sqrt(j/65),v=H*(.9-j/290+.055*Math.sin(j*84))
   box(x+Math.cos(a)*r,v,z+Math.sin(a)*r,H*.18,H*.17,H*.19,[leaf,0x969361,0x666d48][j%3],a,'hoja')
  }
 }
 function table(x,y,z,w=2){
  box(x,y+.74,z,w,.08,.92,wood)
  for(let i of [-1,1])for(let j of [-1,1]){
   box(x+i*(w/2-.12),y+.36,z+j*.35,.065,.72,.065,iron)
   box(x+i*w*.24,y+.23,z+j*.81,.44,.46,.44,stone)
  }
 }
 function bed(x,y,z){
  box(x,y+.19,z,2.1,.38,1.06,wood)
  box(x,y+.46,z,2,.18,1,linen)
  box(x+.68,y+.61,z,.46,.14,.8,pale)
 }
 function screen(x,y,z,n,height,step=.2){
  for(let i=0;i<n;i++)box(x+i*step,y+height/2,z,.065,height,.2,wood)
 }
 function steps(x,y,z,n,width,h,dir=-1){
  for(let i=0;i<n;i++){
   box(x,y+(i+1)*h/n-.085,z+dir*i*.3,width,.17,.305,stone)
   for(const sign of [-1,1]){
    box(x+sign*(width/2-.04),y+(i+1)*h/n+.46,z+dir*i*.3,.035,.92,.035,iron)
    box(x+sign*(width/2-.04),y+(i+1)*h/n+.92,z+dir*i*.3,.05,.05,.305,iron)
   }
  }
 }
 if(id===0)residence()
 if(id===1)house()
 if(id===2)library()
 if(id===3)pavilion()
 return parts
 function residence(){
 const split=0
 box(0,-.16,0,30,.32,30,floor)
 for(let i=-14;i<=14;i++){
  box(i,.002,0,.011,.004,30,0x968d81,0,'junta')
  box(0,.002,i,30,.004,.011,0x968d81,0,'junta')
 }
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
  if(f||j===0||j===6) B(9.46,1.53,z,6.35,3.06,.14,pale)
  if(j==6)continue
  z+=1.675
  for(let x of [6.25,12.6]){
   if(x>10) B(x,1.47,z,.09,2.94,3.26,glass)
   else if(!f){ B(x,1.47,z-.55,.09,2.94,2.1,glass);B(x,2.67,z+1.05,.09,.55,1.04,glass) }
   else B(x,2.67,z+1.05,.09,.55,1.04,glass)
   for(let dz of [-1.55,0,1.55])B(x-.07,1.5,z+dz,.14,3,.065,iron)
   B(x,2.43,z,.2,.055,3.3,iron)
  }
  if(!f)table(X(9.4),y,z)
  if(f){
   B(6.16,1.51,z-.63,.16,3.02,1.98,stone)
   B(6.17,1.22,z+1.03,.09,2.44,1.03,wood)
   bed(X(10.9),y,z-.85)
   B(11.95,.39,z+.63,.69,.78,1.38,wood)
   B(11.19,.24,z+.66,.48,.48,.48,iron)
   B(7.16,1.11,z-1.22,1.32,2.22,.63,stone)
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
  for(let i=23;i<=148;i++)B(4.16,.56,i*.14-10.36,.026,.9,.026,iron)
 }
 if(f<3){

   steps(X(4.94),y,-10.65,10,1.5,1.675)
   steps(X(6.48),y+1.675,-13.35,10,1.5,1.675,1)
   B(5.72,1.57,-14.22,3.1,.21,1.44)
   for(const x of [4.28,7.15])B(x,1.675,-14.6,.2,3.35,.2)
   B(5.72,2.16,-14.86,3.1,.94,.08)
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

 for(const z of [-3,4]){
  box(0,.22,z,3.65,.44,3.9,pale)
  box(0,.45,z,3.25,.05,3.5,leaf)
  for(let i=0;i<12;i++)box(0,.48,z+1.45+i*.086,3.66,.065,.07,wood)
  tree(0,z,5.1)
 }
 }
 function house(){
  // Patio abierto al cielo de 6 × 6. La cubierta y los dinteles se pueden retirar.
  box(0,-.15,0,18,.3,16,floor)
  for(const s of [-1,1]){
   box(s*5.5,3.32,0,5,.24,14,pale)
   box(0,3.32,s*5,6,.24,4,pale)
   box(s*7.91,1.6,0,.18,3.2,14,brick)
   box(s*5.55,1.6,-6.91,4.8,3.2,.18,stone)
   box(s*5.5,1.6,6.9,5,3.2,.2,brick)
   for(const t of [-1,1]){
    box(s*3.12,1.6,t*3.12,.24,3.2,.24,stone)
    box(s*3.07,1.51,t*1.91,.07,3.02,2,glass)
    box(t*2.1,1.51,s*3.07,1.7,3.02,.07,glass)
   }
   for(let j=-3;j<=3;j++){
    box(s*3,1.6,j,.055,3.2,.055,iron)
    box(j,1.6,s*3,.055,3.2,.055,iron)
   }
   for(let j=0;j<8;j++)box(s*(3.5+j*.53),3.55,0,.09,.22,14.2,wood)
   box(-6,1.6,s*1.64,3.65,3.2,.14,pale)
   bed(-6,0,s*4)
   box(-7.25,.48,s*2.45,.75,.96,.74,wood)
  }
  box(0,1.58,-6.93,6.3,3.16,.12,glass)
  screen(-2.95,0,6.85,20,3.2)
  box(2.6,1.6,6.86,.76,3.2,.15,wood)
  box(1.02,1.6,6.87,.13,3.2,.2,iron)
  for(let j=0;j<18;j++)box(j*.22-2.9,3.53,5,.09,.16,4,wood)
  table(5.35,0,-2.6,2.55)
  box(7.23,.48,-4.1,.86,.96,4.9,wood)
  box(5.63,.25,4.5,3.5,.5,1,linen)
  box(5.63,.68,4.94,3.5,.55,.21,stone)
  box(5.45,.17,2.6,1.8,.34,1,wood)
  box(0,.11,0,4.5,.22,4.5,0x959465)
  tree(-.52,.1,5.6)
 }
 function library(){
  box(0,-.17,0,32,.34,22,floor)
  // Sala alta a doble altura, dos estaciones de lectura y pasarela.
  for(let s of [-1,1]){
   box(s*10,4.1,0,8,.2,18,stone)
   box(s*10,8.28,0,8,.24,18,pale)
   box(s*13.88,4.1,0,.24,8.2,18,brick)
   for(let j=-3;j<=3;j++){
    box(s*6.17,4.1,j*2.9,.34,8.2,.34,stone)
    box(s*13.6,4.1,j*2.9,.32,8.2,.32,stone)
   }
   for(const y of [0,4.2]){
    for(const t of [-1,1]){
     box(s*10,1.95+y,8.82*t,7.7,3.9,.12,glass)
     screen(s*10-3.75,y,9*t,25,3.92,.31)
    }
    for(let k=-2;k<=2;k++){
     box(s*12.4,y+1.18,k*3.25,.52,2.36,2.8,wood)
     for(let j=0;j<6;j++)box(s*12.09,y+.18+j*.4,k*3.25,.2,.05,2.8,pale)
     table(s*9,y,k*3.25,2.75)
    }
   }
   box(s*6.08,4.7,2.2,.07,1,13.42,glass)
   box(s*6.08,4.7,-8,.07,1,1.8,glass)
   box(s*3.95,1.96,8.8,4,3.92,.16,glass)
   for(const z of [-8.8,8.8])box(s*4.05,6.28,z,4.2,4.16,.11,glass)
  }
  box(0,4.08,-5.84,12,.24,2.7,stone)
  box(0,4.7,-7.15,12,1,.08,glass)
  box(0,4.7,-4.55,7.4,1,.08,glass)
  box(0,4.1,-8.94,12,8.2,.13,glass)
  for(let s of [-1,1])steps(s*4.85,0,.75,18,2.12,4.2)
  for(let j=0;j<10;j++){
   const z=j*1.86-8.36
   box(0,8.5,z,12.5,1,.18,wood)
   box(0,9,z+.74,12,.08,1.3,glass)
   box(0,8.77,z+1.52,12,.54,.18,stone)
  }
  for(let i=0;i<3;i++)box(0,.23+i*.43,2.75-i*1.08,6,.46,1.02,wood)
 }
 function pavilion(){
  // Ocho pórticos dobles a tres metros. Lamas con voladizos variables.
  box(0,-.17,0,26,.34,12,floor)
  for(let i=0;i<8;i++){
   const x=-10.5+3*i
   for(const s of [-1,1]){
    box(x,1.86,3*s,.28,3.72,.28,pale)
    box(x,3.62,3*s,.68,.18,1.15,iron)
    box(x,.22,s*4.36,.4,.44,1.1,stone)
   }
   box(x,3.92,0,.28,.4,10.6,wood)
  }
  for(let i=-2;i<=2;i++)box(0,4.19,i*1.85,23.6,.18,.13,iron)
  for(let j=0;j<92;j++)box(-11.375+j*.25,4.44,0,.11,.32,9.9+1.6*Math.cos(j/10),wood)
  for(const s of [-1,1])for(let i=0;i<6;i++)box(0,.5,s*(4+i*.14),21.5,.12,.115,wood)
  for(let i=0;i<5;i++)box(0,-.12-i*.16,6.2+i*.4,13,.16,.4,pale)
 }
}
