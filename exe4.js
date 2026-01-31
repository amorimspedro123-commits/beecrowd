const input = require("fs").readFileSync(0, "utf8").trim().split("\n");

const a = parseInt(input[0]);
const b = parseInt(input[1]);

const PROD = a * b;

console.log(`PROD = ${PROD}`);