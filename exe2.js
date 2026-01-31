const input = require('fs').readFileSync(0, 'utf8').trim();

const R = parseFloat(input);
const pi = 3.14159;

const A = pi * R * R;

console.log(`A=${A.toFixed(4)}`);