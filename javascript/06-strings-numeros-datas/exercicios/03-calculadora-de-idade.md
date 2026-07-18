# Exercício 03 — Calculadora de idade 🔴

## Enunciado

Escreva uma função `calcularIdade(anoNascimento, mesNascimento, diaNascimento)` que calcula a idade atual de uma pessoa em anos completos, considerando se o aniversário deste ano já passou ou não.

```js
// Se hoje for 2026-07-17:
calcularIdade(2000, 8, 20); // 25 (aniversário em agosto ainda não chegou)
calcularIdade(2000, 1, 10); // 26 (aniversário em janeiro já passou)
```

## Dica

1. Calcule a diferença simples entre o ano atual e o ano de nascimento.
2. Verifique se o mês/dia de nascimento já ocorreram este ano. Se ainda não ocorreram, subtraia 1 da idade calculada.
3. Lembre-se: `getMonth()` retorna 0-11, então o mês de nascimento informado pelo usuário (1-12) precisa ser ajustado em -1 para comparar corretamente, ou você compara direto os dois no mesmo sistema (0-11).
