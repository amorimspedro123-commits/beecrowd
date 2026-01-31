var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let idFuncionario = parseInt(lines.shift());
let horasTrabalhadas = parseInt(lines.shift());
let valorHora = parseFloat(lines.shift());

let salario = horasTrabalhadas * valorHora;

console.log("NUMBER = " + idFuncionario);
console.log("SALARY = U$ " + salario.toFixed(2));