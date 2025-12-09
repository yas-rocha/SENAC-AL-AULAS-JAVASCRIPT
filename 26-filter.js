const pessoas = [
  { nome: "Yasmin", idade: 17 },
  { nome: "Rocha", idade: 19 },
  { nome: "Adele", idade: 29 },
  { nome: "Maria", idade: 18 },
];

const pessoaComMaisDe18Anos = pessoas.filter
((pessoa) => pessoa.idade >=18)
console.log(pessoaComMaisDe18Anos)