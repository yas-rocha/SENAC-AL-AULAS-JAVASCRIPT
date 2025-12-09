/**
 * Funçôes anônimas 
 * sâo que não possuem um nome defenido.Elas são frequentemente usadas como argumentos para outras funções ou atribuídas a variáveis.
 */

//Exemplo 1: função anônima atribuida a um variável
const saudacao = function (nome) {
   return `Olá, ${nome} `
}
console.log(saudacao("mk"))
//Exemplo 2: função anônima como argumneto para outra função
setTimeout(function ( ) {
    console.log("Essa mensagem é exibida após 2 segundos")
} , 2000
)