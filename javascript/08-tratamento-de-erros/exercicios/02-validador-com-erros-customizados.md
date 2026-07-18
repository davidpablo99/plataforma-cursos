# Exercício 02 — Validador de cadastro com erros customizados 🟡

## Enunciado

Crie duas classes de erro: `CampoObrigatorioError` e `IdadeInvalidaError` (ambas estendendo `Error`). Depois, escreva uma função `validarCadastro({ nome, idade })` que:
- Lança `CampoObrigatorioError` se `nome` estiver vazio ou não for informado.
- Lança `IdadeInvalidaError` se `idade` for menor que 0 ou maior que 120.
- Retorna `true` se tudo estiver válido.

Teste chamando a função dentro de um `try/catch` que distingue os dois tipos de erro usando `instanceof`.

## Casos para testar

| Entrada | Resultado |
|---|---|
| `{ nome: "Ana", idade: 25 }` | `true` |
| `{ nome: "", idade: 25 }` | lança `CampoObrigatorioError` |
| `{ nome: "Beto", idade: 200 }` | lança `IdadeInvalidaError` |
