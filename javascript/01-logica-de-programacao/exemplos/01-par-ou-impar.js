// Exemplo 1 — Par ou ímpar
//
// Pseudocódigo:
// INÍCIO
//   LER número
//   SE número dividido por 2 tiver resto 0 ENTÃO
//     ESCREVER "par"
//   SENÃO
//     ESCREVER "ímpar"
//   FIM SE
// FIM
//
// Aqui já adiantamos um pouco de sintaxe do JS (explicada a fundo no módulo 02).
// O importante neste módulo é ver que o pseudocódigo e o código fazem a mesma coisa.

const numero = 7;

if (numero % 2 === 0) {
  console.log("par");
} else {
  console.log("ímpar");
}

// Rode com: node 01-par-ou-impar.js
// Troque o valor de "numero" e rode de novo para testar outros casos.
