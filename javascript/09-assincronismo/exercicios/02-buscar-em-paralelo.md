# Exercício 02 — Buscando em paralelo 🟡

## Enunciado

Dadas as funções abaixo (já prontas, simulando uma API lenta):

```js
function buscarUsuario(id) {
  return new Promise((resolve) => setTimeout(() => resolve({ id, nome: `Usuário ${id}` }), 1000));
}
```

Escreva uma função `async` chamada `buscarVariosUsuarios(ids)` que busca vários usuários **em paralelo** (não um de cada vez) usando `Promise.all`, e retorna um array com todos os usuários encontrados. Meça o tempo total de execução com `console.time`/`console.timeEnd` (módulo 08) e confirme que buscar 3 usuários leva ~1 segundo (paralelo), não ~3 segundos (sequencial).

## Dica

Use `.map()` (módulo 05) para transformar o array de `ids` num array de Promises (`ids.map(id => buscarUsuario(id))`), depois passe esse array para `Promise.all`.
