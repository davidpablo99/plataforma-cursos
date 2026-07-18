// Solução 03 — Recursão: sequência de Fibonacci
//
// Raciocínio: este problema tem DOIS casos base (0 e 1), porque a fórmula
// recursiva precisa dos dois números anteriores para funcionar — com um caso
// base só, fibonacci(1) tentaria calcular fibonacci(0) + fibonacci(-1), o que
// nunca teria fim. Repare que cada chamada gera DUAS novas chamadas — isso
// cresce exponencialmente e será retomado no curso de Ciência da Computação (Algoritmos e Complexidade) como
// exemplo de recursão ineficiente sem memoização.

function fibonacci(n) {
  if (n === 0) return 0; // caso base 1
  if (n === 1) return 1; // caso base 2
  return fibonacci(n - 1) + fibonacci(n - 2); // passo recursivo
}

console.log(fibonacci(0));  // 0
console.log(fibonacci(1));  // 1
console.log(fibonacci(6));  // 8
console.log(fibonacci(10)); // 55
