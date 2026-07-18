# Exercício 02 — Interseção eficiente de arrays 🔴

## Enunciado

Escreva uma função `interseccao(arrayA, arrayB)` que retorna um array com os elementos que aparecem em **ambos** os arrays, sem duplicados.

```js
console.log(interseccao([1, 2, 3, 4], [3, 4, 5, 6])); // [3, 4]
```

Primeiro, escreva a versão "óbvia" usando `.filter()` + `.includes()` (que é O(n×m) — para cada item de A, procura em todo B). Depois, reescreva usando um `Set` (módulo 01 deste curso (Estruturas de Dados Avançadas)) para conseguir O(n+m). Compare o tempo das duas versões com arrays de 10.000 itens cada, usando `console.time`.

## Dica

Transforme `arrayB` num `Set` primeiro (isso é feito uma vez só). Depois, para cada item de `arrayA`, checar `set.has(item)` é O(1) (muito mais rápido que `.includes()` num array, que é O(n)) — é essa troca que faz a complexidade total cair de O(n×m) para O(n+m).
