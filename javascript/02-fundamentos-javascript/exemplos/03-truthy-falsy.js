// Exemplo 3 — Truthy e falsy
//
// Únicos valores FALSY em JavaScript: false, 0, "", null, undefined, NaN
// Todo o resto (incluindo "0", [], {}) é TRUTHY.

const valores = [false, 0, "", null, undefined, NaN, "0", [], {}, "texto", 1, -1];

for (const valor of valores) {
  // Boolean(valor) converte explicitamente para true/false
  console.log(`${JSON.stringify(valor)} -> ${Boolean(valor) ? "truthy" : "falsy"}`);
}

// Rode com: node 03-truthy-falsy.js
// Observe com atenção: "0" (string) e [] (array vazio) são TRUTHY — é a pegadinha mais comum para quem está começando.
