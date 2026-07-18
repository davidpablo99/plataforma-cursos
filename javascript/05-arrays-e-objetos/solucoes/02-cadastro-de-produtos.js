// Solução 02 — Cadastro de produtos
//
// Raciocínio: o item 4 é a composição de duas operações independentes —
// "quais produtos são eletrônicos" (filter) e "como eu quero exibir o nome
// deles" (map). Encadear os métodos, um depois do outro, deixa o código lido
// quase como a frase em português: "filtre os eletrônicos, depois pegue os
// nomes em maiúsculo".

const produtos = [
  { nome: "Caneta", preco: 2.5, categoria: "papelaria", estoque: 100 },
  { nome: "Notebook", preco: 3500, categoria: "eletrônico", estoque: 5 },
  { nome: "Caderno", preco: 15, categoria: "papelaria", estoque: 40 },
  { nome: "Mouse", preco: 60, categoria: "eletrônico", estoque: 20 },
  { nome: "Grampeador", preco: 25, categoria: "papelaria", estoque: 0 },
];

const nomesDosProdutos = produtos.map((produto) => produto.nome);

const emEstoque = produtos.filter((produto) => produto.estoque > 0);

const valorTotalEmEstoque = produtos.reduce(
  (acumulador, produto) => acumulador + produto.preco * produto.estoque,
  0
);

const nomesEletronicos = produtos
  .filter((produto) => produto.categoria === "eletrônico")
  .map((produto) => produto.nome.toUpperCase());

console.log("nomesDosProdutos:", nomesDosProdutos);
console.log("emEstoque:", emEstoque);
console.log("valorTotalEmEstoque:", valorTotalEmEstoque);
console.log("nomesEletronicos:", nomesEletronicos);
