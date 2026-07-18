# Exercício 03 — Verificador de número primo 🟡

## Enunciado

Escreva um programa que recebe um número `n` (maior que 1) e informa se ele é **primo** (só é divisível por 1 e por ele mesmo).

## Casos para testar

| n | é primo? |
|---|---|
| 7 | sim |
| 10 | não (divisível por 2 e 5) |
| 2 | sim |
| 1 | não (por definição, 1 não é primo) |

## Dica

Percorra os números de 2 até `n - 1` testando se algum divide `n` sem deixar resto (`n % i === 0`). Se encontrar algum, já pode usar `break` — não precisa continuar testando. Use uma variável booleana tipo `ehPrimo` que começa `true` e vira `false` se achar um divisor.
