var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let nome = lines.shift();
let salarioFixo = parseFloat(lines.shift());
let totalVendas = parseFloat(lines.shift());

const percentualComissao = 0.15;
let comissao = totalVendas * percentualComissao;

let totalReceber = salarioFixo + comissao;

console.log("TOTAL = R$ " + totalReceber.toFixed(2));