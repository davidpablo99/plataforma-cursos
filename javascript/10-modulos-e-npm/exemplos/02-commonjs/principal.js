// Exemplo 2 — CommonJS: importando com require
const { somar, subtrair } = require("./matematica");

console.log(somar(2, 3));     // 5
console.log(subtrair(10, 4)); // 6

// Rode com: node principal.js
// (não precisa de "type": "module" no package.json — CommonJS é o padrão
// default do Node quando não configuramos nada)
