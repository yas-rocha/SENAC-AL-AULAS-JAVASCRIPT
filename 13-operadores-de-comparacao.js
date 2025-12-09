//em javascript os operadores de comparacao sao usados para comparar dois valores e retornar um valor booleano (true or false) com base na comparacao
// aqui estao os principais operadores de comparacao:
//igualdade == : Verifica se os dois valores sao iguais, realizando coercao de tipo se necessario - É O "PARECER" PRA SER VALIDO
//estritamente igual ===: verifica se os dois valores sao iguais sem coercao de tipo se necessario
//estritamente desigual !==: verifica se os dois valores sao desiguais sem coercao de tipo
//maior que >: verifica se o valor à esquerda é maior que o valor à direita
//menor que <: verifica se o valor à esquerda é menor que o valor à direita
//maior ou igual >= verifica se o valor à esquerda é maior ou igual que o valor à direita
//menor ou igual <= verifica se o valor à esquerda é menor ou igual que o valor à direita

//igualdade (==)
console.log("Igual (==)");
console.log(5 == "5"); //true, porque realiza coercao de tipo
console.log(5 == 5); //true
console.log(5 == 10); //false

//estritamente igual (===)
console.log("Igual (===)");
console.log(5 === "5"); //false, porque nao realiza coercao de tipo
console.log(5 === 5); //true
console.log(5 === 10); //false

//desigualdade (!=)
console.log("Desigualdade (!=");
console.log(5 != "5"); //false, porque realiza coercao de tipo
console.log(5 != 10); //true
console.log(5 != 5); //false

//estritamente desigual (!=)
console.log("Estritamente Desigual (!=");
console.log(5 !== "5"); //true, porque nao realiza coercao de tipo
console.log(5 !== 10); //true
console.log(5 !== 10); //false

//maior que (>)
console.log("Maior que (>)");
console.log(10 > 5); //true
console.log(5 > 10); //false
console.log(5 > 10); //false

//menor que (<)
console.log("Menor que (<)");
console.log(5 < 10); //true
console.log(10 < 5); //false
console.log(5 < 10); //false

//maior ou igual (>=)
console.log("Maior ou igual que (>=)");
console.log(10 >= 5); //true
console.log(5 >= 10); //false
console.log(5 >= 10); //true

//menor ou igual (<=)
console.log("Menor ou igual que (<=)");
console.log(5 <= 10); //true
console.log(10 <= 5); //false
console.log(5 <= 5); //true

