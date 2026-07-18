# Exercício 04 — Calculadora com higher-order function 🔴

## Enunciado

Crie uma função `calcular(a, b, operacao)` que recebe dois números e uma função `operacao`, e retorna o resultado de `operacao(a, b)`.

Depois, crie 4 funções separadas — `somar`, `subtrair`, `multiplicar`, `dividir` — cada uma recebendo dois números e retornando o resultado da operação correspondente.

Por fim, crie um objeto `operacoes` que mapeia um símbolo de texto (`"+"`, `"-"`, `"*"`, `"/"`) para a função correspondente, e uma função `calculadora(a, b, simbolo)` que usa esse objeto para escolher a função certa e chamá-la através de `calcular`.

```js
console.log(calculadora(10, 5, "+")); // 15
console.log(calculadora(10, 5, "-")); // 5
console.log(calculadora(10, 5, "*")); // 50
console.log(calculadora(10, 5, "/")); // 2
```

## Dica

Um objeto em JS pode guardar funções como valores (visto rapidamente no exemplo de closures com `criarCarteira`). O módulo 05 vai aprofundar objetos — aqui você só precisa usar `operacoes[simbolo]` para "buscar" a função certa dentro do objeto.
