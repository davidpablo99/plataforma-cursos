// Exemplo 1 — Map e Set

const usuario1 = { nome: "Ana" };
const usuario2 = { nome: "Beto" };

const pontuacoes = new Map();
pontuacoes.set(usuario1, 100);
pontuacoes.set(usuario2, 85);

console.log(pontuacoes.get(usuario1)); // 100
console.log(pontuacoes.size);          // 2

for (const [usuario, pontos] of pontuacoes) {
  console.log(usuario.nome, pontos);
}

// Set: valores únicos
const numeros = new Set([1, 2, 2, 3, 3, 3]);
console.log(numeros);      // Set(3) { 1, 2, 3 }
console.log(numeros.size); // 3

numeros.add(4);
numeros.delete(1);
console.log([...numeros]); // [2, 3, 4]

// Uso mais comum: remover duplicados de um array
const comDuplicados = [1, 2, 2, 3, 1, 4];
const semDuplicados = [...new Set(comDuplicados)];
console.log(semDuplicados); // [1, 2, 3, 4]

// Rode com: node 01-map-e-set.js
