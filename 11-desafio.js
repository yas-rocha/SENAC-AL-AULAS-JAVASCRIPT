//Desafio 1- Variáveis e tipos primitivos: Declare duas variáveis, uma contendo seu nome e outra contendo sua idade. imprima essas variáveis no console
//Desafio 2- Crie uma variavel chamada mensagem e atribua a ela uma string. em seguida, altere o valor dessa variável para um número e imprima no console.
//Desafio 3- crie um objeto chamado pessoa com propriedades como nome, idade e profissao. imprima essa propriedades no console
//Desafio 4- adicione uma nova propriedade chamada hobby ao objeto pessoa criado anteriormente.
//Desafio 5- crie uma logica utilizando if else else if verificando uma variavel nota como. use condicionais para imprimir se o aluno foi aprovado, reprovado
// ou se precisar fazer recuperacao (considerando a media como 6); se  anota for maior ou igual a 6 o aluno es´ta aprovado, senao se a nota for maior ou igual
// a 4 e menor que 6 o aluno esta de recuperacao, senao o aluno está aprovado

//-----------------------------------------------------------------------------------------------------------------------------------------------
//Desafio 1

let nome = "Yasmin Rocha"; //se chama atribuir "string" o texto que se coloca entre aspas
console.log(nome);
let idade = "17";
console.log(idade);

//-----------------------------------------------------------------------------------------------------------------------------------------------
//Desafio 2

let mensagem = {
  fala: "Eu sou dev",
};
mensagem.fala = 18;
console.log(mensagem.fala);
//-----------------------------------------------------------------------------------------------------------------------------------------------
//Desafio 3

let pessoa = { //= se fala "atribui"
  nome: "Yasmin Rocha",
  idade: 17,
  profissao: "Estudante",
};
console.log(pessoa);

//Desafio 4

pessoa.hobby = "Leitora";
console.log(pessoa);

//-----------------------------------------------------------------------------------------------------------------------------------------------
//Desafio 5

let media = 6;
if (media < 6) {
  console.log("Você está reprovado");
} else if (media >= 4 && media <= 6) {
  console.log("Você está de recuperação");
} else {
  console.log("Você está aprovado");
}
