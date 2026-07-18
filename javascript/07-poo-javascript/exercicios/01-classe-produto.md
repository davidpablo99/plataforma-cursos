# Exercício 01 — Classe Produto 🟢

## Enunciado

Crie uma classe `Produto` com:
- Propriedades: `nome`, `preco`, `estoque` (definidas no constructor).
- Método `vender(quantidade)`: reduz o estoque em `quantidade` e retorna o novo estoque. Se `quantidade` for maior que o estoque disponível, deve lançar um erro (`throw new Error(...)`) com a mensagem `"Estoque insuficiente"`.
- Um getter `valorTotalEmEstoque` que retorna `preco * estoque`.

## Casos para testar

```js
const notebook = new Produto("Notebook", 3500, 10);
console.log(notebook.valorTotalEmEstoque); // 35000
console.log(notebook.vender(3));           // 7
console.log(notebook.valorTotalEmEstoque); // 24500
// notebook.vender(100); // deve lançar erro "Estoque insuficiente"
```
