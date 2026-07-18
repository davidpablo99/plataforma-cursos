# Exercício 01 — Validador de senha 🟢

## Enunciado

Escreva uma função `senhaEhValida(senha)` que retorna `true` somente se a senha:
- Tiver pelo menos 8 caracteres.
- Contiver pelo menos um número.

## Casos para testar

| senha | válida? |
|---|---|
| "abc123de" | true |
| "abcdefgh" | false (sem número) |
| "ab1" | false (menos de 8 caracteres) |

## Dica

Para "contém pelo menos um número", uma forma simples é percorrer os caracteres (ou usar uma expressão regular simples como `/[0-9]/.test(senha)` — se ainda não viu regex, tudo bem usar um loop com `.split("")` e checar cada caractere com `Number.isInteger(Number(caractere))` ou comparando se está entre "0" e "9").
