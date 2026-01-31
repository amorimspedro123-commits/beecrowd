var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let valores = lines.shift().split(" ");
let A = parseFloat(valores[0]);
let B = parseFloat(valores[1]);
let C = parseFloat(valores[2]);

const PI = 3.14159;

let triangulo = (A * C) / 2;
let circulo = PI * Math.pow(C, 2);
let trapezio = ((A + B) * C) / 2;
let quadrado = B * B;
let retangulo = A * B;

console.log("TRIANGULO: " + triangulo.toFixed(3));
console.log("CIRCULO: " + circulo.toFixed(3));
console.log("TRAPEZIO: " + trapezio.toFixed(3));
console.log("QUADRADO: " + quadrado.toFixed(3));
console.log("RETANGULO: " + retangulo.toFixed(3));
