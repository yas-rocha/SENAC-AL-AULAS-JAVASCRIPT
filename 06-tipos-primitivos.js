/**
 * tipos primitivos
 * 
 * string
 * nuber
 * boolean
 * null
 * symnbol
 * undefined
 */

//string:representa cadeeia de caracteres como texto.
let nome = " Maria Kamila"
let nome2 = "rosilda Barbosa"
let nome3 = "Adilson  Ferreira"

//number: representa valores numéricos, tanto inteiros quanto de ponto flutuante.
let idade = 17
let altura = 1.70

//boolean: representa valores lógicos, que podem ser verdadeiro (true) ou falso (false).
let isEstudante = true 
let isTrabalhando = false

//undefined: representa que uma variável foi declarado, mas ainda não foi atribuído um valor a ela.
let endereco
console.log(endereco)

//null: representa a ausencia intencional de qualquer valor de objeto.
let telefone = null

//symbol: representa um valor único e imutávbel, 
let id = Symbol("id")
let outrold = Symbol("id")

console.log(nome)
console.log(nome2)
console.log(nome3)
console.log(idade)
console.log(altura)
console.log(isEstudante)
console.log(isTrabalhando)
console.log(telefone)
console.log(id === outrold) //false ,pois cada symbol é único.