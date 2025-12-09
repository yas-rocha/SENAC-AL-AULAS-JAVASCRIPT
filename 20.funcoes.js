/**
 * Funçoês em javaScript - são blocos de construção fundamentais em JS.Conjunto de instruções que executa uma tarefa ou calcula um valor.
 */

//declaração de função 

function saudacao(){
    console.log("Olá!! Seja bem-vindo(a)!")
}

//chamada da função
saudacao ()

//Função com parâmetros
function soma(a, b ){
    return a + b
}

const resultado = soma (5, 2)
console.log("A soma é : " + resultado )