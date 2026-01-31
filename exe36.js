var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let valores = lines[0].split(' ');
let A = parseFloat(valores[0]);
let B = parseFloat(valores[1]);
let C = parseFloat(valores[2]);

let delta = (B * B) - (4 * A * C);

if (A === 0 || delta < 0) {
console.log("Impossivel calcular");
} else {
    
let r1 = (-B + Math.sqrt(delta)) / (2 * A);
let r2 = (-B - Math.sqrt(delta)) / (2 * A);

    
console.log("R1 = " + r1.toFixed(5));
console.log("R2 = " + r2.toFixed(5));
}