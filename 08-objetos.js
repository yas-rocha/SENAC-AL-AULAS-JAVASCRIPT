//objetos são coleções de propriedades, onde cada propriedade é uma associacao entre uma chave (ou nome) e um valor
let pessoa = {
  nome: "Yasmin Rocha",
  idade: 17,
  profissao: "Desenvolvedora",
  empregado: false,
  saudacao: function () {
    console.log("Olá, meu nome é " + this.nome);
  },
};
console.log(pessoa.nome); // Acessando a propriedade "nome"
console.log(pessoa.idade); //Vendo o que tem dentro da propriedade "idade"
console.log(pessoa.profissao);
console.log(pessoa.empregado);
console.log(pessoa);

pessoa.saudacao();
