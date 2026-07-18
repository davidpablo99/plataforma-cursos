# Exercício 04 — Média do aluno 🟡

## Enunciado

Escreva o pseudocódigo de um algoritmo que:
1. Lê três notas de um aluno.
2. Calcula a média das três notas.
3. Informa se o aluno foi **aprovado** (média >= 7), está de **recuperação** (média entre 5 e 6.9) ou foi **reprovado** (média < 5).

## Casos para testar

| Nota 1 | Nota 2 | Nota 3 | Média | Resultado |
|---|---|---|---|---|
| 8 | 9 | 7 | 8.0 | aprovado |
| 5 | 6 | 5 | 5.33 | recuperação |
| 2 | 3 | 4 | 3.0 | reprovado |

## Dica

Primeiro resolva o subproblema "calcular a média" isoladamente, depois use o resultado dela como entrada de uma decisão — dividir o problema em partes menores (igual fizemos no exercício do maior de três).
