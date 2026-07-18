# Exercício 02 — Fila de atendimento com prioridade 🔴

## Enunciado

Usando a classe `Fila` do exemplo 2 como inspiração, crie uma `FilaComPrioridade` onde cada item tem um `nome` e uma `prioridade` (`"urgente"` ou `"normal"`). O método `desenfileirar()` deve **sempre** retornar primeiro os itens `"urgente"` (na ordem em que chegaram entre si), e só depois os `"normal"` (também na ordem de chegada entre si).

```js
const fila = new FilaComPrioridade();
fila.enfileirar("Ana", "normal");
fila.enfileirar("Beto", "urgente");
fila.enfileirar("Carla", "normal");
fila.enfileirar("Davi", "urgente");

console.log(fila.desenfileirar()); // "Beto" (urgente, chegou primeiro entre os urgentes)
console.log(fila.desenfileirar()); // "Davi" (urgente)
console.log(fila.desenfileirar()); // "Ana" (normal, chegou primeiro entre os normais)
console.log(fila.desenfileirar()); // "Carla" (normal)
```

## Dica

Uma forma simples: mantenha DUAS filas internas (uma para urgentes, uma para normais). No `enfileirar`, decida em qual das duas colocar o item, de acordo com a prioridade. No `desenfileirar`, tente tirar da fila de urgentes primeiro; se estiver vazia, tire da fila de normais.
