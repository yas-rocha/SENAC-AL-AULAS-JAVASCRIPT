/**
 * Estrutura de repetição - parte 03
 * 
 * for of - permite iterar sobre elementos iteráveis (arrays, strings, maps, sets, etc...)
 */
const listaDeEmails = [
    "maria@gmail.com",
    "kamila@gmail.com",
    "senac@al.senac.br"
];

for (let email of listaDeEmails) {
    console.log(`Enviado email para ${email}`);
}

const nome = "maria kamila";
for (let letra of nome) {
    console.log(letra);
}
