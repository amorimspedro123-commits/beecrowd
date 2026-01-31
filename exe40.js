var input = require('fs').readFileSync('/dev/stdin', 'utf8');

var values = input.split(/\s+/).map(Number);

let n1 = values[0];
let n2 = values[1];
let n3 = values[2];
let n4 = values[3];

let media = (n1 * 2 + n2 * 3 + n3 * 4 + n4 * 1) / 10;


media = Math.floor(media * 10) / 10;

console.log("Media: " + media.toFixed(1));

if (media >= 7.0) {
    console.log("Aluno aprovado.");
} else if (media < 5.0) {
    console.log("Aluno reprovado.");
} else {
 console.log("Aluno em exame.");
    
    let notaExame = values[4];
    console.log("Nota do exame: " + notaExame.toFixed(1));
    
    let mediaFinal = (media + notaExame) / 2;
    
    if (mediaFinal >= 5.0) {
        console.log("Aluno aprovado.");
    } else {
        console.log("Aluno reprovado.");
    }
    console.log("Media final: "+ mediaFinal.toFixed(1));
}