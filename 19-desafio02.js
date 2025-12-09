//Exercicio 01
let frutas = ["maçã", "banana","laranja","morango", "maracuja"]
console.log(frutas.length) 
//Exercicio 02 - FOR

for (let i = 0; i <frutas.length; i++) {
    console.log(frutas[i]);//imprime cada frutas
}
//Exercicio 03 - FOR IN

 let usuario = {
    nome: "maria kamila",
    email:"mk@gmail.com",
 }

 for (let chave in usuario) {
    console.log( chave + ":" + usuario[chave])
 }
 //Exercicio 04 - FOR OF
 for (let fruta of frutas) {
    console.log(fruta)
 }

//desafio 01
function encontrarFrutas(fruta) {   
    for(let i = 0; i <frutas.length; i++ ) {
        if(frutas[i] === fruta){
     return "Fruta encontrada"
        }
    }
     return "Fruta não encontrada"
}
console.log(encontrarFrutas("banana"))
console.log(encontrarFrutas("jaca"))