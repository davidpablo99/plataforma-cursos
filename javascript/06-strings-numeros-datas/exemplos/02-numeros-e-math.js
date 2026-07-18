// Exemplo 2 — Números e o objeto Math

console.log((3.14159).toFixed(2));  // "3.14"
console.log(Number.isInteger(5));   // true
console.log(Number.isInteger(5.5)); // false
console.log(parseInt("42px"));      // 42
console.log(parseFloat("3.14kg"));  // 3.14

console.log(Math.round(4.5)); // 5
console.log(Math.floor(4.9)); // 4
console.log(Math.ceil(4.1));  // 5
console.log(Math.abs(-7));    // 7
console.log(Math.max(3, 7, 2)); // 7
console.log(Math.min(3, 7, 2)); // 2

function numeroAleatorioEntre(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(numeroAleatorioEntre(1, 6)); // simula um dado

// Ponto flutuante
console.log(0.1 + 0.2);              // 0.30000000000000004
console.log((0.1 + 0.2).toFixed(2)); // "0.30"

// Rode com: node 02-numeros-e-math.js
