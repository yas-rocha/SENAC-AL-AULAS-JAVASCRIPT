//Desafio 1 - Switch: Crie um programa que utiliza o switch para imprimir o dia da semana correspondente a um numero (1 a 7), voce deve criar uma variavel de que irá receber um numero de 1 a 7, dentro do seu switch voce deve imprimir no console o dia da semana correspondente ao numero: dia 1 corresponde a segunda e assim por diante
//Desafio 2 - Operadores lógicos: Crie um programa que verifica se um número está entre 10 e 20 (inclusive) ou se é igual a 5
//Desafio 3 - Crie um programa que compara se duas variaveis strings sao iguais. use o operador ESTRITAMENTE IGUAL. se as strings forem iguais imprime no console: "as strings sao iguais", caso contrario, imprima "as strings sao diferentes"

//Desafio 1

let dia = "8";

switch (dia) {
  case "0":
    console.log("Domingo");
    break;
  case "1":
    console.log("Segunda");
    break;
  case "2":
    console.log("Terça");
    break;
  case "3":
    console.log("Quarta");
    break;
  case "4":
    console.log("Quinta");
    break;
  case "5":
    console.log("Sexta");
    break;
  case "6":
    console.log("Sábado");
    break;
  default:
    console.log("Número inválido");
}

//Desafio 2

let quantidade = 3;
if (quantidade === 5) {
  console.log("Você escolheu o 5");
} else if (quantidade >= 10 && quantidade <= 20) {
  console.log("Está entre 10 a 20");
} else {
  console.log("Está fora");
}//a chave serve pra abrir uma funcao 

//Desafio 3

let variavel = "Eu odeio química";
if (variavel === "Eu odeio matemática") {
  console.log("As strings são iguais");
} else {
  console.log("As strings são diferentes");
}
