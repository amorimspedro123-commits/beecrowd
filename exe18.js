const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();

let valor = parseInt(input);
const original = valor;

const notas = [100, 50, 20, 10, 5, 2, 1];

console.log(original);

for (let nota of notas) {
  const quantidade = Math.floor(valor / nota);
  console.log(`${quantidade} nota(s) de R$ ${nota},00`);
  valor %= nota;
}