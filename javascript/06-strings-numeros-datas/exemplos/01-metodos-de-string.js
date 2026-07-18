// Exemplo 1 — Métodos de string

const texto = "  JavaScript é incrível  ";

console.log(texto.length);
console.log(texto.trim());
console.log(texto.toUpperCase());
console.log(texto.includes("Script"));
console.log(texto.trim().split(" "));
console.log(texto.trim().replace("incrível", "poderoso"));
console.log(texto.trim().replaceAll("i", "I"));

console.log("JavaScript".slice(0, 4));  // "Java"
console.log("JavaScript".slice(-6));    // "Script"

console.log("7".padStart(2, "0")); // "07"
console.log("7".padEnd(4, "*"));   // "7***"

// Capitalizando a primeira letra (padrão muito comum)
const nome = "  ana  ";
const nomeLimpo = nome.trim();
const nomeCapitalizado = nomeLimpo.charAt(0).toUpperCase() + nomeLimpo.slice(1);
console.log(`Bem-vinda, ${nomeCapitalizado}!`); // "Bem-vinda, Ana!"

// Rode com: node 01-metodos-de-string.js
