# Exercício 04 — Corrigindo bugs de tipo 🟡

## Enunciado

O código abaixo tenta somar dois números vindos de um formulário (que sempre chegam como **string**), mas tem um bug. Identifique o problema e corrija.

```js
const quantidade1 = "10"; // veio de um <input> HTML, por isso é string
const quantidade2 = "5";  // idem

const total = quantidade1 + quantidade2;

console.log(`O total é ${total}`); // saída atual (errada): "O total é 105"
```

A saída esperada, depois da correção, é: `"O total é 15"`.

## Dica

O problema não é a lógica — é o **tipo** dos dados. Reveja a seção de coerção de tipos em `teoria.md` (seção 8) e o exemplo `04-coercao-de-tipos.js`.
