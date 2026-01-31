const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();

const distancia = parseInt(input);


const tempo = distancia * 2;


console.log(`${tempo} minutos`);