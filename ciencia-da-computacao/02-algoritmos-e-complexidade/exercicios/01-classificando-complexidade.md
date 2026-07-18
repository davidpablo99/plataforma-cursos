# Exercício 01 — Classificando complexidade 🟢

## Enunciado

Para cada função abaixo, identifique a complexidade (O(1), O(n) ou O(n²)) e justifique em uma frase.

```js
// A
function primeiroEUltimo(array) {
  return [array[0], array[array.length - 1]];
}

// B
function somaTodos(array) {
  return array.reduce((acc, n) => acc + n, 0);
}

// C
function paresIguais(array) {
  let pares = 0;
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
      if (array[i] === array[j]) pares++;
    }
  }
  return pares;
}

// D
function contemValor(array, valor) {
  return array.includes(valor);
}
```

## Dica

`.includes()` por baixo dos panos percorre o array item por item — pense na complexidade dela como equivalente a um `for` que pode parar assim que encontra o valor.
