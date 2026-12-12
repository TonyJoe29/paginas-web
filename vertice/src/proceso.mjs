// Una sección esquemática que se construye en cinco pasos.
const capas=[
  '<path d="M6 114h243M24 119h204M32 25v100m181-100v100" stroke-dasharray="4 4"/><circle cx="185" cy="25" r="12"/>',
  '<path d="M35 112V63h173v49M23 63h197M65 62V32h86v30" fill="#f6f4ee" fill-opacity=".1"/>',
  '<path d="M48 112V74h58v38m11 0V74h71v38M76 33v29m34-29v29M17 59V32h33M10 32h14M10 59h14M30 69h183"/>',
  '<path d="M33 112V64h7v48zm167 0V64h7v48zM63 32h91v5H63zM22 63h199v5H22z" fill="currentColor"/>',
  '<path d="M51 111V77m6 34V77m6 34V77m6 34V77m6 34V77m6 34V77m6 34V77m6 34V77m6 34V77M227 114V83l-8-12m9 17 10-12"/><ellipse cx="228" cy="70" rx="17" ry="25"/>'
]
export const seccion=i=>`<svg aria-hidden="true" viewBox="0 0 256 140">${capas.slice(0,i+1).join('')}</svg>`
