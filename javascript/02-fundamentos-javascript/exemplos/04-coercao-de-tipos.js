// Exemplo 4 — Coerção (conversão) de tipos

console.log("5" + 3);   // "53"  -> "+" com string concatena
console.log("5" - 3);   // 2     -> "-" converte para número
console.log("5" * "2"); // 10    -> "*" converte os dois lados para número
console.log("dez" - 3); // NaN   -> "dez" não vira número válido

// Conversões explícitas (a forma recomendada, sem depender de "adivinhação" do JS)
console.log(Number("42"));   // 42
console.log(Number("abc"));  // NaN
console.log(String(42));     // "42"
console.log(Boolean(0));     // false
console.log(Boolean("oi"));  // true

// Template string sempre converte para string, sem susto:
const preco = 19.9;
const quantidade = 3;
console.log(`Total: ${preco * quantidade}`); // "Total: 59.7"

// Rode com: node 04-coercao-de-tipos.js
