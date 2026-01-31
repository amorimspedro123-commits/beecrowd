const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();

let segundosTotais = parseInt(input);

const horas = Math.floor(segundosTotais / 3600);
segundosTotais %= 3600;

const minutos = Math.floor(segundosTotais / 60);
const segundos = segundosTotais % 60;

console.log(`${horas}:${minutos}:${segundos}`);