/**
 *map() - percorre todos os elementos de um array  e aplica uma função a cada um do seus elementos
 * */

const pessoas = [
  { nome: "Yasmin", idade: 17 },
  { nome: "Rocha", idade: 19 },
  { nome: "Adele", idade: 29 },
  { nome: "Maria", idade: 18 },
];

//o que ta dentro de colchete eh sempre um array

const nomes = pessoas.map((pessoa) => {
  return {
    nome: pessoa.nome,
  };
});
console.log(nomes);
