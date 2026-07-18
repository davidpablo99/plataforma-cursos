# Exercício 02 — Closure: contador regressivo 🟡

## Enunciado

Crie uma função `criarContadorRegressivo(valorInicial)` que retorna uma função. Cada vez que a função retornada for chamada, ela deve diminuir 1 do valor e retornar o valor atual. Quando chegar a 0, deve continuar retornando 0 (nunca negativo).

```js
const contagem = criarContadorRegressivo(3);
console.log(contagem()); // 2
console.log(contagem()); // 1
console.log(contagem()); // 0
console.log(contagem()); // 0 (não deve virar -1)
```

## Dica

É o mesmo padrão do exemplo `03-closures.js`, só que decrescendo em vez de crescer, com uma trava para não passar de zero.
