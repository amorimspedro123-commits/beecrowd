var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');


let valores = lines[0].split(' ').map(Number);


let original = [...valores];


let ordenados = valores.sort((a, b) => a - b);


console.log(ordenados[0]);
console.log(ordenados[1]);
console.log(ordenados[2]);


console.log("");


console.log(original[0]);
console.log(original[1]);
console.log(original[2]);