/**
 * Escopo
 * 
 * 2 tipo de escopo: global e local
 */
 let escopoGlobal = "Global"//macete: global= tudo e aonde quiser

function escopoLocal() {
    let escopoLocalinterno = "Local"//macete: local=aracaju n entra em arapiraca 
    console.log (escopoLocalinterno) //acessível aqui
}

escopoLocal()
console.log(escopoGlobal) // Erro
//console.log(escopoLocalinterno)