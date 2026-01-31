var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var linhas = input.split('\n');

let A = parseInt(linhas.shift());
let B = parseInt(linhas.shift());
let C = parseInt(linhas.shift());
let D = parseInt(linhas.shift());

let DIFERENCA = (A * B - C * D);

console.log(`DIFERENCA = ${DIFERENCA}`);