/**
 * Funções de seta (Arrow Functions) são uma sintaxe mais curta para escrever funções em JS.
 * Elas não possuem seu próprio contexto de 'this', o que pode sewr útil em certas situações.
 */
//Exemplo 1: Função de seta simples 
const saudacao = () => {
    return "Olá mundo"
}
console.log(saudacao())
//exemplo 2:
const soma = (a, b) => {
    return a + b 
}
console.log(soma(5, 2))

//exemplo 3: omissão das chaves e do 'return' para funções de uma única linha
const multiplicacao = (a, b) => a * b
console.log(multiplicacao(5,2))