// Exemplo 1 — Comparando complexidades na prática (O(n) vs O(n²))

function temDuplicadosON2(array) {
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
      if (i !== j && array[i] === array[j]) return true;
    }
  }
  return false;
}

function temDuplicadosON(array) {
  const vistos = new Set();
  for (const item of array) {
    if (vistos.has(item)) return true;
    vistos.add(item);
  }
  return false;
}

const arrayGrande = Array.from({ length: 5000 }, (_, i) => i); // sem duplicados, pior caso

console.time("O(n²)");
temDuplicadosON2(arrayGrande);
console.timeEnd("O(n²)");

console.time("O(n)");
temDuplicadosON(arrayGrande);
console.timeEnd("O(n)");

// Rode com: node 01-comparando-complexidades.js
// Observe a diferença de tempo — ela cresce MUITO mais se aumentar "length" para 20000.
