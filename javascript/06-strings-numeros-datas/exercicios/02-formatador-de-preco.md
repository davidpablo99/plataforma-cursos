# Exercício 02 — Formatador de preço 🟡

## Enunciado

Escreva uma função `formatarPreco(valor)` que recebe um número (ex: `1234.5`) e devolve uma string no formato de moeda brasileira, usando `toLocaleString`:

```js
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
```

Teste com valores diferentes e confirme que o resultado usa vírgula como separador decimal e o símbolo "R$".

## Casos para testar

| valor | saída esperada |
|---|---|
| 1234.5 | "R$ 1.234,50" |
| 5 | "R$ 5,00" |
| 0 | "R$ 0,00" |

## Reflexão (sem precisar codar)

Por que `toLocaleString` é mais confiável do que montar a string "na mão" concatenando "R$" + valor.toFixed(2)? Pense no caso de valores grandes (ex: 1234567.89) — o que `toFixed` sozinho NÃO resolve que `toLocaleString` resolve?
