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

pessoa.idade = 18; //modificando valor de "idade"
pessoa.profissao = "Dev Junior";

console.log(pessoa);
pessoa.cidade = "Arapiraca";
console.log(pessoa);
delete pessoa.cidade;
delete pessoa.saudacao;
