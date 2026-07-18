// Exemplo 1 — ES Modules: importando exports nomeados e default
import multiplicar, { somar, subtrair, PI } from "./matematica.js";

console.log(somar(2, 3));       // 5
console.log(subtrair(10, 4));   // 6
console.log(multiplicar(4, 5)); // 20
console.log(PI);                // 3.14159

// Para rodar este exemplo:
// 1. Crie um package.json na pasta "01-es-modules" com { "type": "module" }
//    (ou rode com a extensão .mjs em vez de .js)
// 2. node principal.js
