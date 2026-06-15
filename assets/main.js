console.log("script caricato");

const macchina = {
    marca: "Ferrari",
    modello: "LaFerrari",
    "anno": 2016,
    alimentazione: "ibrida"

};
console.log(macchina["anno"]);

const chiave = prompt("Quale informazione vuoi leggere?");
console.log(macchina[chiave]);

