//arrays sao objetos que armazenam lista de valores em uma variavel

//declaracap de um array
let frutas = ["maçã", "banana", "laranja"] //eh pra voce nao ficar copiando um monte de coisa e executar a lista

//acessando elementos do array
console.log(frutas[0]) //maçã
console.log(frutas[2])

//adicionando um elemento ao final do array
frutas.push("Uva")
console.log(frutas) // ["maçã", "banana", ... ]

//removendo o ultimo elemento do array
let ultimaFruta = frutas.pop()
console.log(ultimaFruta)
console.log(frutas)

frutas.splice(1, 3)
console.log(frutas)