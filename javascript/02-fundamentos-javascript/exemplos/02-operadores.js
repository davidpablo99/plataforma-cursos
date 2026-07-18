// Exemplo 2 — Operadores aritméticos, de comparação e lógicos

// Aritméticos
console.log(10 + 3);  // 13
console.log(10 % 3);  // 1  (resto da divisão — base do par/ímpar)
console.log(2 ** 10); // 1024 (potência)

// Comparação: sempre prefira === e !==
console.log(5 == "5");   // true  (evite: compara só valor)
console.log(5 === "5");  // false (compara valor E tipo — use sempre este)

// Lógicos
const idade = 20;
const temCarteira = true;
console.log(idade >= 18 && temCarteira); // true — as duas condições precisam ser verdadeiras

const ehFeriado = false;
const ehFimDeSemana = true;
console.log(ehFeriado || ehFimDeSemana); // true — basta uma ser verdadeira

console.log(!temCarteira); // false — inverte o valor

// Rode com: node 02-operadores.js
