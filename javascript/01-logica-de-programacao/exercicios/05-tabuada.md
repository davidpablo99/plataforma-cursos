# Exercício 05 — Tabuada 🔴

## Enunciado

Escreva o pseudocódigo de um algoritmo que:
1. Lê um número N.
2. Imprime a tabuada completa de N, do 1 até o 10 (ex: "N x 1 = N", "N x 2 = 2N", ..., "N x 10 = 10N").

Depois, como desafio extra, modifique o algoritmo para imprimir a tabuada de **todos os números de 1 até 10** (ou seja, uma repetição dentro de outra repetição).

## Casos para testar (parte 1, N=3)

```
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
...
3 x 10 = 30
```

## Dica para o desafio extra

Se para imprimir a tabuada de UM número você precisa de uma repetição (de 1 a 10), para imprimir a tabuada de VÁRIOS números você precisa repetir esse processo inteiro várias vezes — uma repetição "por fora" controlando qual N está sendo usado, e a repetição de sempre "por dentro". Isso se chama **laço aninhado** e vai aparecer bastante em estruturas de dados (módulo 05 e 12).
