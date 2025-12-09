const pessoas = [
  { nome: "Yasmin", idade: 17 },
  { nome: "Rocha", idade: 19 },
  { nome: "Adele", idade: 29 },
  { nome: "Maria", idade: 18 },
];

//o que ta dentro de colchete eh sempre um array

pessoas.forEach((pessoa, indice) => {
    console.log(pessoa,indice)
})
