# Exercício 01 — Ordenação por prioridade com Strategy 🟡

## Enunciado

Adicione ao `tarefaServico.listar` a capacidade de ordenar o resultado por um critério escolhido (`"prioridade"` ou `"titulo"`), usando o padrão Strategy (curso de Engenharia de Software (Padrões de Projeto)): um objeto mapeando o nome do critério para uma função comparadora, escolhida dinamicamente.

```js
const estrategiasDeOrdenacao = {
  prioridade: (a, b) => PESO_PRIORIDADE[b.prioridade] - PESO_PRIORIDADE[a.prioridade],
  titulo: (a, b) => a.titulo.localeCompare(b.titulo),
};
```

Depois, exponha essa opção na API (`GET /tarefas?ordenarPor=prioridade`) e no front-end (um novo `<select>` de ordenação).

## Dica

`PESO_PRIORIDADE` pode ser um objeto simples: `{ alta: 3, media: 2, baixa: 1 }`, usado para transformar a string de prioridade num número comparável — reaproveita o "número mágico nomeado" do curso de Engenharia de Software (Clean Code e Boas Práticas).
