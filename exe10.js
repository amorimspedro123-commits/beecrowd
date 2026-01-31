var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let linha1 = lines.shift().split(" ");
let codPeca1 = parseInt(linha1[0]);
let qtdPeca1 = parseInt(linha1[1]);
let valorUnitario1 = parseFloat(linha1[2]);

let linha2 = lines.shift().split(" ");
let codPeca2 = parseInt(linha2[0]);
let qtdPeca2 = parseInt(linha2[1]);
let valorUnitario2 = parseFloat(linha2[2]);

let total = (qtdPeca1 * valorUnitario1) + (qtdPeca2 * valorUnitario2);

console.log("VALOR A PAGAR: R$ " + total.toFixed(2));