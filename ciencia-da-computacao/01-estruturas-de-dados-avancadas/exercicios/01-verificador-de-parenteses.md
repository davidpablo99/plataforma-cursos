# Exercício 01 — Verificador de parênteses balanceados 🟡

## Enunciado

Usando a classe `Pilha` do exemplo 2, escreva uma função `parentesesBalanceados(texto)` que retorna `true` se todos os parênteses `(` e `)` na string estiverem corretamente balanceados (cada abertura tem um fechamento correspondente, na ordem certa).

## Casos para testar

| texto | resultado |
|---|---|
| "(a + b) * (c - d)" | true |
| "(a + b" | false (falta fechar) |
| "a + b)" | false (fecha sem ter aberto) |
| "((a + b) * c)" | true |

## Dica

Percorra a string caractere por caractere: a cada `(`, empilhe algo (ex: o próprio caractere); a cada `)`, tente desempilhar — se a pilha já estiver vazia nesse momento, já é desbalanceado (retorne `false` na hora). No fim, se a pilha não estiver vazia, também é desbalanceado (sobrou abertura sem fechamento).
