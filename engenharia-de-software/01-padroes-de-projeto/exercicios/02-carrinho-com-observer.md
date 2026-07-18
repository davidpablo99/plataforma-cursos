# Exercício 02 — Carrinho de compras com Observer 🔴

## Enunciado

Usando a classe `EmissorDeEventos` do exemplo 3, crie uma classe `Carrinho` que **estende** `EmissorDeEventos` (composição via herança é aceitável aqui, já que Carrinho "é um tipo de" emissor de eventos). O carrinho deve ter:

- `itens = []` e `total = 0`.
- Método `adicionarItem({ nome, preco })`: adiciona o item, soma o preço ao total, e **emite** o evento `"itemAdicionado"` passando o item adicionado.

Depois, registre DOIS observadores diferentes para o evento `"itemAdicionado"`:
1. Um que imprime `"Item adicionado: {nome}"`.
2. Um que imprime o `total` atualizado do carrinho.

## Dica

Como `Carrinho extends EmissorDeEventos`, dentro de `adicionarItem` você pode chamar `this.emitir("itemAdicionado", item)` diretamente — `this` já tem os métodos `on`/`emitir` herdados.
