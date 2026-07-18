# Solução 01 — Ordenação por prioridade com Strategy

## Ajuste em `tarefaServico.js`

```js
const PESO_PRIORIDADE = { alta: 3, media: 2, baixa: 1 };

const estrategiasDeOrdenacao = {
  prioridade: (a, b) => PESO_PRIORIDADE[b.prioridade] - PESO_PRIORIDADE[a.prioridade],
  titulo: (a, b) => a.titulo.localeCompare(b.titulo),
};

export function criarTarefaServico(repositorio) {
  return {
    async listar({ categoria, concluida, ordenarPor } = {}) {
      const tarefas = await repositorio.todas();
      const filtradas = tarefas.filter((tarefa) => {
        const combinaCategoria = !categoria || tarefa.categoria === categoria;
        const combinaStatus = concluida === undefined || tarefa.concluida === concluida;
        return combinaCategoria && combinaStatus;
      });

      const comparador = estrategiasDeOrdenacao[ordenarPor];
      if (!comparador) return filtradas; // sem ordenação, se "ordenarPor" não for reconhecido

      return [...filtradas].sort(comparador); // copia antes de ordenar (módulo 05/19)
    },
    // ...criar, concluir, remover continuam iguais
  };
}
```

## Ajuste em `tarefaController.js`

```js
async listar(req, res) {
  const { categoria, concluida, ordenarPor } = req.query;
  const filtro = {
    categoria,
    concluida: concluida === undefined ? undefined : concluida === "true",
    ordenarPor,
  };
  res.json(await servico.listar(filtro));
},
```

## Por que isso é o padrão Strategy

Adicionar um terceiro critério de ordenação (ex: `"categoria"`) exigiria só uma nova entrada no objeto `estrategiasDeOrdenacao` — nenhuma linha de `listar()` precisaria mudar. É o mesmo raciocínio da calculadora do módulo 04 e do exemplo de desconto do curso de Engenharia de Software (Padrões de Projeto): trocar um `if/else` crescente por uma tabela de funções escolhida dinamicamente.
