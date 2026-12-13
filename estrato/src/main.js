{
const el=id=>document.getElementById(id)
const cases=[
['Gran Acuario Mar de Cortés','Mazatlán, México　 /　 Cultural','acuario','Muros de concreto sobre el agua'],
['Casa de Estudiantes Vértice','Maqueta ficticia　 /　 Académico','casa','Maqueta genérica de vivienda colectiva'],
['Urbina 65','Mazatlán, México　 /　 Hospedaje','urbina','Patio arbolado entre pasarelas']]
let n=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function stopCover(){el('cover').getAnimations().forEach(a=>a.cancel())}
reduced.addEventListener('change',()=>{if(reduced.matches)stopCover()})
function change(step){
 n=(n+step+3)%3
 const [title,kind,id,alt]=cases[n]
 el('title').textContent=title
 el('kind').textContent=kind
 el('go').href='#'+id
 el('num').textContent='0'+(n+1)
 el('inicio').style.setProperty('--progress',(n+1)*100/3+'%')
 const img=el('cover')
 img.src='img/'+n+'.webp'
 img.alt='Interpretación imaginaria. '+alt
 stopCover()
 if(!reduced.matches){

 img.animate([{opacity:.35,transform:'scale(1.04)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'})
 }
}
el('next').onclick=()=>change(1)
el('prev').onclick=()=>change(-1)
function group(id,out,notes){
 const buttons=document.querySelectorAll('#'+id+' button')
 buttons.forEach((b,i)=>{
 b.setAttribute('aria-pressed',String(!i))
 b.onclick=()=>{
 buttons.forEach(other=>other.setAttribute('aria-pressed',String(b===other)))
 el(out).textContent=notes[i]
 }
 })
}
group('years','history',[el('history').textContent,'En entrevista, Tatiana Bilbao explica el vínculo con el Parque Central y su laguna de regulación. El recorrido busca acercarnos a la vida del mar de Cortés.','En mayo, el director del proyecto reporta más del 55 % de avance. El concreto aparente da continuidad a los muros entre las salas y el exterior.','Obra terminada. En la plaza, el visitante decide el orden de las salas. La luz y la vegetación interrumpen la secuencia de recintos cerrados.'])
group('patios','air',[el('air').textContent,'02　El edificio se apoya en el límite sur. Al norte, los pasillos abiertos reciben la brisa y la luz indirecta.','03　Bloque, concreto aparente y herrería. Frente a las superficies macizas, las barandillas dejan pasar la mirada hacia los patios.'])
const tilt=el('tilt')
tilt.oninput=()=>{
 const f=tilt.value/100
 el('plane').setAttribute('transform','translate(220 '+(150+24*f)+') scale('+(.88+.12*f)+' '+(.88-.44*f)+') rotate('+45*f+')')
 el('walls').style.stroke='inherit'

 el('plane').querySelectorAll('use').forEach(u=>u.remove())
 for(let i=1;i<=25*f;i++){
 const layer=document.createElementNS('http://www.w3.org/2000/svg','use')
 layer.setAttribute('href','#walls')
 layer.setAttribute('transform','translate('+(-i*2)+' '+(-i*2)+')')
 layer.style.stroke=i+1>25*f?'#fff':'#896554'

 el('plane').append(layer)
 }
}
tilt.oninput()
el('simulate').onclick=()=>{
 if(!el('service').reportValidity())return
 el('result').hidden=false
 el('result').textContent='Consulta simulada · '+el('service').value+' / '+el('use').value+'. '+['','Para la primera reunión, prepara la ubicación y una lista de espacios.','El siguiente paso sería revisar el anteproyecto y sus planos.','Reuniríamos el proyecto ejecutivo y el calendario previsto.'][el('service').selectedIndex]+' Sin envío.'
}
el('reset').onclick=()=>{
 el('service').selectedIndex=el('use').selectedIndex=0
 el('result').hidden=true
 el('service').focus()
}
}


