// Exemplo 2 — map, filter, reduce e forEach

const numeros = [1, 2, 3, 4, 5];

// forEach: repete uma ação, não gera array novo (retorna undefined)
numeros.forEach((numero) => console.log(`forEach: ${numero}`));

// map: transforma cada item, gera um array NOVO do mesmo tamanho
const dobrados = numeros.map((numero) => numero * 2);
console.log("map:", dobrados);       // [2, 4, 6, 8, 10]
console.log("original intacto:", numeros); // [1, 2, 3, 4, 5]

// filter: seleciona itens que passam num teste
const pares = numeros.filter((numero) => numero % 2 === 0);
console.log("filter:", pares); // [2, 4]

// reduce: reduz o array a um único valor
const soma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
console.log("reduce (soma):", soma); // 15

// Encadeando os três (muito comum em código real):
const produtos = [
  { nome: "Caneta", preco: 2, categoria: "papelaria" },
  { nome: "Notebook", preco: 3500, categoria: "eletrônico" },
  { nome: "Caderno", preco: 15, categoria: "papelaria" },
  { nome: "Mouse", preco: 60, categoria: "eletrônico" },
];

const totalPapelaria = produtos
  .filter((produto) => produto.categoria === "papelaria")
  .map((produto) => produto.preco)
  .reduce((acumulador, preco) => acumulador + preco, 0);

console.log("total papelaria:", totalPapelaria); // 17

// Rode com: node 02-map-filter-reduce.js
