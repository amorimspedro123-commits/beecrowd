const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim().split(" ");

const a = parseInt(input[0]);
const b = parseInt(input[1]);
const c = parseInt(input[2]);


const maiorAB = (a + b + Math.abs(a - b)) / 2;


const maiorABC = (maiorAB + c + Math.abs(maiorAB - c)) / 2;


console.log(`${maiorABC} eh o maior`);