// Solução 04 — Agrupador por categoria (reduce avançado)
//
// Raciocínio: este é o uso mais "avançado" de reduce — o acumulador não é um
// número, é um objeto que vai crescendo. Para cada produto, eu preciso
// garantir que a "gaveta" (chave) daquela categoria já existe no acumulador
// ANTES de tentar colocar o nome dentro dela — se eu pular essa checagem, o
// código quebra na primeira vez que uma categoria nova aparece
// (`acc[categoria]` seria undefined, e undefined.push não existe).

const produtos = [
  { nome: "Caneta", preco: 2.5, categoria: "papelaria", estoque: 100 },
  { nome: "Notebook", preco: 3500, categoria: "eletrônico", estoque: 5 },
  { nome: "Caderno", preco: 15, categoria: "papelaria", estoque: 40 },
  { nome: "Mouse", preco: 60, categoria: "eletrônico", estoque: 20 },
  { nome: "Grampeador", preco: 25, categoria: "papelaria", estoque: 0 },
];

const porCategoria = produtos.reduce((acumulador, produto) => {
  if (!acumulador[produto.categoria]) {
    acumulador[produto.categoria] = [];
  }
  acumulador[produto.categoria].push(produto.nome);
  return acumulador; // sempre devolva o acumulador, senão a próxima iteração o perde
}, {});

console.log(porCategoria);
// { papelaria: [ 'Caneta', 'Caderno', 'Grampeador' ], eletrônico: [ 'Notebook', 'Mouse' ] }
