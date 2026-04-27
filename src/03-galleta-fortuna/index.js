const mensajes = [
  'El bug no existe, existe tu falta de fe.',
  'console.log era inocente. Tú no.',
  'Funciona en mi máquina. Envío la máquina.',
  'No es un bug, es una feature sin documentar.',
  'El código legacy eres tú en el pasado saboteando tu futuro.',
  'El CSS no está roto. Tú estás roto.',
  'Dijiste "solo un cambio pequeño" y aquí estamos.',
  'La documentación existe. Nadie la lee. Esto es la guerra.',
  'undefined is not a function, pero sí es tu personalidad.',
  'Funciona. No toques nada. No preguntes por qué.',
  'Tu yo del viernes dejó esto para tu yo del lunes. Hay que hablar.',
  'El amor es como el merge: a veces hay conflictos que resolver a mano.',
]

const btnGalleta = document.getElementById('btn-galleta')

function handleClick() {
  // Math.floor, por que round puede darme 11, undefined
  const frase = mensajes[Math.floor(Math.random() * mensajes.length)]

  const cardWrap = document.querySelector('div')
  cardWrap.innerHTML = `
    <article >
      <p>"${frase}"</p>
    </article>
    <button id="btn-reload">Jugar de nuevo</button>
  `
  this.replaceWith(cardWrap)
  const btnReload = document.querySelector('#btn-reload')
  btnReload.addEventListener('click', () => location.reload())
}

btnGalleta.addEventListener('click', handleClick)
