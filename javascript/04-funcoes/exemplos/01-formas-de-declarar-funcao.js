// Exemplo 1 — As três formas de declarar uma função + hoisting

// Function declaration: pode ser chamada ANTES de aparecer no arquivo
console.log(somar(2, 3)); // funciona mesmo declarada abaixo — 5

function somar(a, b) {
  return a + b;
}

// Function expression: a variável "subtrair" só existe a partir desta linha
const subtrair = function (a, b) {
  return a - b;
};
console.log(subtrair(5, 2)); // 3

// Arrow function: forma mais enxuta
const multiplicar = (a, b) => {
  return a * b;
};
console.log(multiplicar(4, 3)); // 12

// Arrow function com retorno implícito (uma linha, sem chaves nem "return")
const dividir = (a, b) => a / b;
console.log(dividir(10, 2)); // 5

// Rode com: node 01-formas-de-declarar-funcao.js
// Descomente a linha abaixo para ver o erro de hoisting com arrow function:
// console.log(dobro(5));
// const dobro = (n) => n * 2; // ReferenceError: Cannot access 'dobro' before initialization
