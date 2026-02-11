console.log(document)
const parrafo = document.querySelector('p');
console.log(parrafo)
parrafo.textContent = 'Dayana'
const porClase = document.querySelector('.parrafo')
console.log(porClase)
porClase.textContent = 'Lizarazo'
const nodoElemento = document.querySelector('p')
console.log(nodoElemento)
const nombre = document.querySelector('id')

const documento = document.querySelector('#documento')
documento.textContent = '125487';

const curso = document.createElement('p')
curso.textContent = 'Adso';


const body = document.querySelector("body");
body.appendchild(curso)

for (let i = 0; i > nodoElemento; i++) {
  console.log(i)
}


documento.addEventListener('click', () => {
  alert('Soy un click')
    body.classList.toogle('bg')
})
const formulario = document.querySelector('form')
formulario.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log(nombre.value)

  let tarea = document.createElement('p')
  tarea.textContent = input.value
  tarea.appendChild(tarea)
})

