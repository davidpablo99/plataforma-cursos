# Exercício 01 — Parser seguro de JSON 🟢

## Enunciado

Escreva uma função `parseSeguro(texto)` que tenta converter uma string em objeto com `JSON.parse`. Se a conversão falhar, a função deve capturar o erro e retornar `null` em vez de deixar o programa quebrar.

## Casos para testar

```js
console.log(parseSeguro('{"nome":"Ana"}')); // { nome: "Ana" }
console.log(parseSeguro("{ inválido"));     // null
```
