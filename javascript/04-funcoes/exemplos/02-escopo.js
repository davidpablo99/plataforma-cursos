// Exemplo 2 — Escopo global, de função e de bloco

const global = "eu existo em todo lugar";

function exemplo() {
  const local = "eu só existo dentro desta função";
  console.log(global); // acessa o escopo de fora sem problema
  console.log(local);
}

exemplo();
console.log(global);

// Descomente para ver o erro de escopo:
// console.log(local); // ReferenceError: local is not defined

// Escopo de bloco: "dentroDoIf" só existe dentro das chaves do if
if (true) {
  const dentroDoIf = "só existo aqui dentro";
  console.log(dentroDoIf);
}
// console.log(dentroDoIf); // ReferenceError

// var IGNORA escopo de bloco (mais um motivo para evitar var — módulo 02):
if (true) {
  var comVar = "var vaza para fora do bloco";
}
console.log(comVar); // funciona (mas isso é considerado um problema, não uma vantagem)

// Rode com: node 02-escopo.js
