function surviveRoulette(n, k) {
  const newK = k - 1
  console.log('La k actual es: ', newK)
  let arr = Array.from({ length: n }, (_, i) => i)
  console.log('El arr inicial es: ', arr)
  let indiceDelete = 0
  while (arr.length !== 1) {
    indiceDelete += newK
    if (indiceDelete >= arr.length) {
      indiceDelete %= arr.length
    }
    console.log('Arr antes de eliminar: ', arr)
    console.log('Número a eliminar', arr[indiceDelete])
    arr.splice(indiceDelete, 1)
    console.log('--------------')
  }
  return arr[0]
}

console.log(surviveRoulette(7, 3))
