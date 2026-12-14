const select = s => document.querySelector(s)
const input = select('#buscar')
const clearButton = select('#limpiar')
const normalize = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
const groups = Array.from(document.querySelectorAll('section'), section => ({
  section,
  rows: Array.from(section.querySelectorAll('li'), row => ({
    row, text: normalize(section.querySelector('h3').textContent+' '+row.innerText)
  }))
}))
function update(){
  const query = normalize(input.value.trim())
  const words = query.split(/\s+/).map(w=>w==='tostadas'?'tostada':w)
  let count = 0
  for(const {section,rows} of groups){
    const before = count
    for(const {row,text} of rows){
      row.hidden = !words.every(w=>text.includes(w))
      if(!row.hidden) count++
    }
    section.hidden = count===before
  }
  select('#estado').textContent = query ? count+' resultados' : ''
  select('#vacio').hidden = count>0
  select('#indice').hidden = !!query
  clearButton.hidden = !input.value
}
input.addEventListener('input',update)
input.addEventListener('keydown',e=>{if(e.key==='Escape') clearButton.click()})
clearButton.onclick = ()=>{input.value='';update();input.focus()}
select('#filtro').hidden = false
window.addEventListener('pageshow',update)
for(const a of document.querySelectorAll('.atajos a')) a.onclick = ()=>{input.value='';update()}
