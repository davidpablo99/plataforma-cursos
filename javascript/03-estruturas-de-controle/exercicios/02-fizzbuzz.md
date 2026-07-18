# Exercício 02 — FizzBuzz 🟡

## Enunciado

Clássico universal de entrevistas de programação. Imprima os números de 1 a 30, mas:
- Se o número for múltiplo de 3, imprima "Fizz" em vez do número.
- Se for múltiplo de 5, imprima "Buzz" em vez do número.
- Se for múltiplo de 3 **e** de 5, imprima "FizzBuzz".
- Caso contrário, imprima o próprio número.

## Casos para testar

| número | saída |
|---|---|
| 3 | Fizz |
| 5 | Buzz |
| 15 | FizzBuzz |
| 7 | 7 |

## Dica

A ordem dos testes importa: teste "múltiplo de 3 E de 5" **antes** dos testes individuais, senão o "Fizz" ou "Buzz" isolado "rouba" o caso do 15 antes de chegar no FizzBuzz.
