// Exemplo 4 — Recursão e funções como valores (higher-order functions)

function fatorial(n) {
  if (n <= 1) return 1; // caso base — sem isso, a recursão nunca para
  return n * fatorial(n - 1); // passo recursivo
}

console.log(fatorial(5)); // 120

// Teste de mesa (pilha de chamadas) para fatorial(4):
// fatorial(4) = 4 * fatorial(3)
//             = 4 * (3 * fatorial(2))
//             = 4 * (3 * (2 * fatorial(1)))
//             = 4 * (3 * (2 * 1))
//             = 24

// Higher-order function: recebe outra função como argumento
function processar(numero, operacao) {
  return operacao(numero);
}

const dobro = (n) => n * 2;
const triplo = (n) => n * 3;
const quadrado = (n) => n * n;

console.log(processar(5, dobro));    // 10
console.log(processar(5, triplo));   // 15
console.log(processar(5, quadrado)); // 25

// Rode com: node 04-recursao-e-higher-order.js
// Descomente para provocar o stack overflow de propósito (recursão sem caso base):
// function semCasoBase(n) { return n * semCasoBase(n - 1); }
// semCasoBase(5); // RangeError: Maximum call stack size exceeded
