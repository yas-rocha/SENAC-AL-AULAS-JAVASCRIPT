/**
 * Estrutura de repetição - parte 2
 * 
 * for in -percorre os índices ou chaves de um objeto/array
 */
const pessoa = {
    nome: "kamila",
    idade: 28,
    profissao: "futura psicóloga"
}
for(const atributo in pessoa){
    console.log( "O atributo" + atributo + " = " +
        pessoa[atributo]
    )
}