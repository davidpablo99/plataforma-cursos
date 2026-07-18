// Exemplo 1 — Arrays: básico e navegação

const frutas = ["maçã", "banana", "uva"];

console.log(frutas[0]);                  // "maçã"
console.log(frutas.length);               // 3
console.log(frutas[frutas.length - 1]);   // "uva"

frutas.push("pera");
console.log(frutas); // ["maçã","banana","uva","pera"]

frutas.pop();
console.log(frutas); // ["maçã","banana","uva"]

frutas.unshift("morango");
console.log(frutas); // ["morango","maçã","banana","uva"]

frutas.shift();
console.log(frutas); // ["maçã","banana","uva"]

// Percorrendo: jeito manual (módulo 03) vs for...of
for (let i = 0; i < frutas.length; i++) {
  console.log(`índice ${i}: ${frutas[i]}`);
}

for (const fruta of frutas) {
  console.log(`fruta: ${fruta}`);
}

// Rode com: node 01-arrays-basico.js
