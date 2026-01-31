const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();

let diasTotais = parseInt(input);

const anos = Math.floor(diasTotais / 365);
diasTotais %= 365;

const meses = Math.floor(diasTotais / 30);
const dias = diasTotais % 30;

console.log(`${anos} ano(s)`);
console.log(`${meses} mes(es)`);
console.log(`${dias} dia(s)`);