// Exemplo 3 — Bubble Sort (O(n²), didático) e memoização de Fibonacci

function bubbleSort(array) {
  const copia = [...array];
  for (let i = 0; i < copia.length; i++) {
    for (let j = 0; j < copia.length - i - 1; j++) {
      if (copia[j] > copia[j + 1]) {
        [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]];
      }
    }
  }
  return copia;
}

console.log(bubbleSort([5, 2, 8, 1, 9])); // [1, 2, 5, 8, 9]
console.log([5, 2, 8, 1, 9].sort((a, b) => a - b)); // sempre prefira isso em produção

// Fibonacci: sem memoização (O(2^n) — trava para n grande) vs com memoização (O(n))
function fibonacciSemMemo(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacciSemMemo(n - 1) + fibonacciSemMemo(n - 2);
}

function fibonacciComMemo(n, cache = new Map()) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  if (cache.has(n)) return cache.get(n);

  const resultado = fibonacciComMemo(n - 1, cache) + fibonacciComMemo(n - 2, cache);
  cache.set(n, resultado);
  return resultado;
}

console.time("fibonacciSemMemo(30)");
console.log(fibonacciSemMemo(30));
console.timeEnd("fibonacciSemMemo(30)"); // já demora perceptivelmente

console.time("fibonacciComMemo(50)");
console.log(fibonacciComMemo(50));
console.timeEnd("fibonacciComMemo(50)"); // instantâneo, mesmo sendo um n bem maior

// Rode com: node 03-bubble-sort-e-memoizacao.js
// (não tente fibonacciSemMemo(50) sem memoização — vai travar por muito tempo)
