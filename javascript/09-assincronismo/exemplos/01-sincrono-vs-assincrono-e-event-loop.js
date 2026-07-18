// Exemplo 1 — Síncrono vs assíncrono e o Event Loop

console.log("1");
setTimeout(() => console.log("2 (via setTimeout)"), 1000);
console.log("3");
// Saída: 1, 3, 2 (via setTimeout) — "2" só aparece depois de 1 segundo

// Provando que setTimeout(fn, 0) não roda "na hora":
console.log("A");
setTimeout(() => console.log("B (mesmo com 0ms, espera a call stack esvaziar)"), 0);
console.log("C");
// Saída: A, C, B

// Rode com: node 01-sincrono-vs-assincrono-e-event-loop.js
