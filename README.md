# Esercizio
Crea un oggetto con una proprietà la cui chiave contiene uno spazio. Leggila con la bracket notation. Poi chiedi all'utente tramite prompt quale proprietà vuole vedere e mostrala a console.



## Descrizione
- marca
- modello
- "anno" (prompt)
- alimentazione

## Codifica
``` js
const macchina = {
    marca: "Ferrari",
    modello: "LaFerrari",
    "anno": 2016,
    alimentazione: "ibrida"

};
console.log(macchina["anno"]);

const chiave = prompt("Quale informazione vuoi leggere?");
console.log(macchina[chiave]);


```
