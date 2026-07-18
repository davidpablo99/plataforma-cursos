# Exercício 04 — Tabuleiro de asteriscos 🔴

## Enunciado

Usando laços aninhados, imprima um "tabuleiro" quadrado de tamanho `n x n` feito de asteriscos, uma linha por `console.log`. Para `n = 4`:

```
****
****
****
****
```

Depois, como desafio extra, imprima um **triângulo** de asteriscos, onde a linha `i` tem `i` asteriscos. Para `n = 4`:

```
*
**
***
****
```

## Dica

Para o quadrado: laço externo controla a linha, laço interno sempre roda `n` vezes. Para o triângulo: laço interno roda até o valor da linha atual (não até `n`). Monte a string da linha inteira antes de dar o `console.log` (concatenando em uma variável dentro do laço interno).
