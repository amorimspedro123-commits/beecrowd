var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');


let [horaInicial, horaFinal] = lines[0].split(' ').map(Number);

let duracao;

if (horaInicial < horaFinal) {
   
    duracao = horaFinal - horaInicial;
} else {
   
    duracao = (24 - horaInicial) + horaFinal;
}

console.log("O JOGO DUROU " + duracao + " HORA(S)");