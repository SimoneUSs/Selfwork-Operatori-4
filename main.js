let numGattiTotali = 44
let numGattiInFila = 6

let numFile = Math.floor(numGattiTotali / numGattiInFila)
console.log(numFile);

let numGattiRimastiFuori = numGattiTotali % numGattiInFila
console.log(numGattiRimastiFuori);

let numGattiMancanti = numGattiInFila - numGattiRimastiFuori
console.log(numGattiMancanti);

console.log(`ci sono ${numFile} file di gatti e ne mancano ${numGattiMancanti} per una nuova fila con un avanzo di ${numGattiRimastiFuori}`);