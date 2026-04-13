console.log('Copia, para primitivos como (number, string, boolean): ')
const num1 = 100
let num2 = num1 // eslint-disable-line no-useless-assignment 
num2 = 39
console.log('num1:', num1) // 100
console.log('num2:', num2) // 39

console.log('Usa referencia original en ({}, [])')
const per1 = { nombre: 'Luis'}
let per2 = per1
per2.nombre = 'Cielo'
console.log('per1', per1)
console.log('per2', per2)



