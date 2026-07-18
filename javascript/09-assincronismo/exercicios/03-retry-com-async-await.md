# Exercício 03 — Retry automático com async/await 🔴

## Enunciado

Dada a função abaixo, que **falha aleatoriamente** (simulando uma API instável):

```js
function operacaoInstavel() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.7) {
        reject(new Error("Falha temporária"));
      } else {
        resolve("Sucesso!");
      }
    }, 300);
  });
}
```

Escreva uma função `async` chamada `comRetry(funcao, tentativasMaximas)` que:
1. Tenta chamar `funcao()`.
2. Se falhar, tenta de novo, até no máximo `tentativasMaximas` vezes.
3. Se todas as tentativas falharem, lança o último erro capturado.
4. Se der certo em qualquer tentativa, retorna o resultado imediatamente (sem tentar de novo).

Teste chamando `comRetry(operacaoInstavel, 5)`.

## Dica

Use um `for` (módulo 03) de 1 até `tentativasMaximas`, com um `try/catch` (módulo 08) dentro do loop. Guarde o erro da última tentativa numa variável para poder relançá-lo se todas falharem.
