// Exemplo 2 — switch

const diaSemana = 3;
let nome;

switch (diaSemana) {
  case 1:
    nome = "Domingo";
    break;
  case 2:
    nome = "Segunda";
    break;
  case 3:
    nome = "Terça";
    break;
  case 4:
    nome = "Quarta";
    break;
  case 5:
    nome = "Quinta";
    break;
  case 6:
    nome = "Sexta";
    break;
  case 7:
    nome = "Sábado";
    break;
  default:
    nome = "Dia inválido";
}

console.log(nome); // "Terça"

// Demonstração do "fallthrough" (vazamento) quando esquecemos o break:
let resultado = "";
switch (2) {
  case 1:
    resultado += "um ";
  case 2:
    resultado += "dois "; // começa a rodar aqui...
  case 3:
    resultado += "três "; // ...e "vaza" para cá também, sem break!
    break;
  case 4:
    resultado += "quatro ";
}
console.log(resultado); // "dois três " -- provavelmente não era o que você queria

// Rode com: node 02-switch.js
