//estrutura de repeticao-parte 1
//for
//inicializacao; condição de parada; incremento/decremento
for (let i = 0; i < 5; i++) {
  console.log("Executando o for");
}

const listaDeEmails = [
  "marcio@email.com",
  "coutinho@email.com",
  "senac@al.senac.br",
];
//console.log(listaDeEmails.length)
for (let i = 0; i < listaDeEmails.length; i++) {
  console.log(`Enviando email para ${listaDeEmails[i]}`);
}

