# Exercício 02 — Cadastro de produtos 🟡

## Enunciado

Dado o array de objetos:

```js
const produtos = [
  { nome: "Caneta", preco: 2.5, categoria: "papelaria", estoque: 100 },
  { nome: "Notebook", preco: 3500, categoria: "eletrônico", estoque: 5 },
  { nome: "Caderno", preco: 15, categoria: "papelaria", estoque: 40 },
  { nome: "Mouse", preco: 60, categoria: "eletrônico", estoque: 20 },
  { nome: "Grampeador", preco: 25, categoria: "papelaria", estoque: 0 },
];
```

1. Crie um array `nomesDosProdutos` só com os nomes (use `.map`).
2. Crie um array `emEstoque` só com os produtos que têm `estoque > 0` (use `.filter`).
3. Calcule o `valorTotalEmEstoque` — a soma de `preco * estoque` de todos os produtos (use `.reduce`).
4. Crie um array `nomesEletronicos` com os nomes dos produtos da categoria "eletrônico", em MAIÚSCULO (use `.filter` + `.map` encadeados).

## Dica

Para o item 4, encadeie `.filter(...).map(...)` — filtre primeiro, transforme depois. Para maiúsculo, use `.toUpperCase()` (mais detalhado no módulo 06).
