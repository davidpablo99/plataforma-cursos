// Exemplo 1 — if/else if/else e operador ternário

const nota = 6;

if (nota >= 7) {
  console.log("aprovado");
} else if (nota >= 5) {
  console.log("recuperação");
} else {
  console.log("reprovado");
}

// O mesmo tipo de decisão, em versão simples, como ternário:
const idade = 20;
const status = idade >= 18 ? "maior de idade" : "menor de idade";
console.log(status);

// Ternário aninhado funciona, mas fica difícil de ler — evite:
// const categoria = nota >= 7 ? "aprovado" : nota >= 5 ? "recuperação" : "reprovado";
// Prefira o if/else if/else de cima quando tiver mais de uma condição.

// Rode com: node 01-if-else-e-ternario.js
