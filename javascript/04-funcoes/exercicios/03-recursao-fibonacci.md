# Exercício 03 — Recursão: sequência de Fibonacci 🟡

## Enunciado

Escreva uma função recursiva `fibonacci(n)` que retorna o n-ésimo número da sequência de Fibonacci, onde cada número é a soma dos dois anteriores:

```
0, 1, 1, 2, 3, 5, 8, 13, 21, ...
```

## Casos para testar

| n | fibonacci(n) |
|---|---|
| 0 | 0 |
| 1 | 1 |
| 6 | 8 |
| 10 | 55 |

## Dica

Caso base: `fibonacci(0) = 0` e `fibonacci(1) = 1`. Passo recursivo: `fibonacci(n) = fibonacci(n-1) + fibonacci(n-2)`. Repare que essa recursão chama a si mesma **duas vezes** por chamada — isso será usado no curso de Ciência da Computação (Algoritmos e Complexidade) para discutir complexidade e por que essa versão fica lenta para `n` grande.
