# Exercício 05 — Validador de acesso 🔴

## Enunciado

Crie três variáveis: `idade`, `possuiCadastro` (boolean) e `aceitouTermos` (boolean). Depois, usando **apenas uma expressão lógica** (sem `if`), crie uma variável `podeAcessar` que seja `true` somente quando:

- a idade for maior ou igual a 18, **E**
- o usuário possuir cadastro, **E**
- o usuário tiver aceitado os termos.

Imprima `podeAcessar`.

Depois, no mesmo exercício, crie uma segunda variável `precisaDeAjuda` que seja `true` quando o usuário **não** possuir cadastro **OU** não tiver aceitado os termos (mesmo que a idade seja válida).

## Casos para testar

| idade | possuiCadastro | aceitouTermos | podeAcessar | precisaDeAjuda |
|---|---|---|---|---|
| 20 | true | true | true | false |
| 15 | true | true | false | false |
| 20 | false | true | false | true |
| 20 | true | false | false | true |

## Dica

`podeAcessar` usa `&&`; `precisaDeAjuda` usa `||` combinado com `!` (negação). Não use `if` — a ideia é praticar que uma expressão lógica **já é** um valor booleano, sem precisar de decisão explícita.
