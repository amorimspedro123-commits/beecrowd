const input = require("fs").readFileSync(0, "utf8").trim().split("\n");

const A = parseFloat(input[0]);
const B = parseFloat(input[1]);
const C = parseFloat(input[2]);

const MEDIA = ((A * 2) + (B * 3) + (C * 5)) / 10;

console.log(`MEDIA = ${MEDIA.toFixed(1)}`);