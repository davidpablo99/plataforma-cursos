// Exemplo 2 — Soma de 1 até N
//
// Pseudocódigo:
// INÍCIO
//   LER N
//   total ← 0
//   PARA cada número de 1 até N FAÇA
//     total ← total + número
//   FIM PARA
//   ESCREVER total
// FIM
//
// Este exemplo mostra a estrutura de REPETIÇÃO, um dos três pilares (teoria.md, seção 4).

const n = 5;
let total = 0;

for (let numero = 1; numero <= n; numero++) {
  total = total + numero;
  // Descomente a linha abaixo para ver o "teste de mesa" acontecendo em tempo real:
  // console.log(`numero=${numero} total=${total}`);
}

console.log(total); // esperado: 15 (1+2+3+4+5)

// Rode com: node 02-soma-1-ate-n.js
// Desafio em aula: mude "n" para 10 e faça o teste de mesa no papel ANTES de rodar.
