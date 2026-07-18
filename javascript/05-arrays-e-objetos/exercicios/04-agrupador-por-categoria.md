# Exercício 04 — Agrupador por categoria (reduce avançado) 🔴

## Enunciado

Dado o mesmo array `produtos` do exercício 02, use **apenas `.reduce()`** para criar um objeto `porCategoria` onde cada chave é uma categoria e o valor é um array com os nomes dos produtos daquela categoria. Resultado esperado:

```js
{
  papelaria: ["Caneta", "Caderno", "Grampeador"],
  eletrônico: ["Notebook", "Mouse"]
}
```

## Dica

O "acumulador" do `.reduce()` não precisa ser um número — pode ser um objeto (ou até um array de objetos). Comece o acumulador como `{}` e, a cada item, verifique se a chave da categoria já existe; se não existir, crie um array vazio antes de adicionar o nome.
