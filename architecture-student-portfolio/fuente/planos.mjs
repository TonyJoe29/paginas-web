import {geometry,wood,glass,iron} from './geometria.mjs'
import {projects,fmt} from './datos.mjs'
const f=n=>+n.toFixed(3)
const text=(x,y,s,cl='')=>`<text x="${x}" y="${y}" ${cl}>${s}</text>`
const line=(x,y,w,h,attr='')=>`<path d="M${x} ${y}l${w} ${h}" ${attr}/>`
function dim(a,b,y,label){
 const tick=x=>line(x,y-.27,0,.54)+line(x-.15,y+.15,.3,-.3)
 return tick(a)+tick(b)+line(a,y,b-a,0)+text((a+b)/2,y-.28,label)
}
export function drawing(id,view){
 const p=projects[id],plan=view.startsWith('p'),n=Number(view.slice(1)),section=view==='sec'
 const h=plan?p.bounds[1]:p.bounds[2],w=p.bounds[0]
 const W=Math.max(18,w/2+5),H=h/2+(plan&&id===0?8:5)
 const y0=plan?0:h/2
 let fill=[],cut=[]
 for(const b of geometry(id)){
  if(b.kind==='hoja'||b.kind==='junta')continue
  let {x,y,z,w:a,h:c,d,color}=b
  const front=plan?y+c/2:z+d/2,back=plan?y-c/2:z-d/2
  const plane=plan?p.base*n+1.22:section?p.axis:Infinity
  if(back>plane||plan&&front<n*p.base-.001)continue
  const solid=front>=plane
  const ink=color===wood?'#da9470':color===glass?'#667785':color===iron?'#9c9d9b':solid?'#f1eee6':plan?'#292d30':'#454749'
  const rect=`<rect x="${f(x-a/2)}" y="${f(plan?z-d/2:y0-y-c/2)}" width="${f(a)}" height="${f(plan?d:c)}" fill="${ink}" stroke="${solid?'#e5e6e0':'#969a9b'}" stroke-width="${solid?.045:.022}"/>`
  if(solid)cut.push(rect)
  else fill.push([front,rect])
 }
 const base=h/2
 let marks=dim(-w/2,w/2,H-1.05,fmt(w)+' m')
 if(plan){
  const parts=[[-14,-4,4,14],[-8,-3,3,8],[-14,-6,6,14],[-13,-10.5,10.5,13]][id]
  for(let i=1;i<parts.length;i++)marks+=dim(parts[i-1],parts[i],-H+1.6,fmt(parts[i]-parts[i-1]))
  marks+='<g transform="rotate(-90)">'+dim(-base,base,W-1.3,fmt(h)+' m')+'</g>'
  marks+=line(-W+1.4,p.axis,W*2-5.8,0,'stroke-dasharray=".38 .18"')+text(-W+.9,p.axis+.2,'A')+text(W-3.7,p.axis+.2,'A')
  if(id===0&&n)marks+='<path stroke="#e89e78" fill="none" stroke-width=".17" d="M-5 9V-8.7H5V9"/>'
 }else{
  for(const y of [...p.levels.map((_,j)=>p.base*j),h]){
   marks+=line(w/2-.55,base-y,1.25,0)+text(w/2+1.9,base-y+.21,(y?'+':'±')+fmt(y))
  }
  marks+='<g transform="rotate(-90)">'+dim(-base,base,-W+1.9,fmt(h)+' m')+'</g>'
 }
 const title=plan?p.levels[n]:section?'Corte A–A':'Alzado de acceso'
 const ruler=Array.from({length:5},(_,i)=>`<rect x="${-W+1+i}" y="${H-.65}" width="1" height=".19" fill="${i%2?'#303338':'#edece9'}"/>`).join('')
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-W} ${-H} ${2*W} ${2*H}" role="img"><title>${p.title} · ${title} · cotas en metros</title><rect x="${-W}" y="${-H}" width="100%" height="100%" fill="#171a1d"/>${fill.sort((a,b)=>a[0]-b[0]).map(o=>o[1]).join('')}${cut.join('')}<g font-family="Consolas,monospace" font-size=".62" text-anchor="middle" stroke="#eeaa87" stroke-width=".034" fill="#ffc19c">${marks}${ruler}${text(-W+7,H-.35,'5 m')}</g></svg>`
}
