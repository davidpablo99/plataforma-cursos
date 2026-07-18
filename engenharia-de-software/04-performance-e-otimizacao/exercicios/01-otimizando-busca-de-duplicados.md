# Exercício 01 — Otimizando busca de pedidos por cliente 🟡

## Enunciado

A função abaixo, para cada cliente, busca todos os pedidos daquele cliente — mas é O(n×m):

```js
function pedidosPorCliente(clientes, pedidos) {
  return clientes.map((cliente) => ({
    cliente: cliente.nome,
    pedidos: pedidos.filter((p) => p.clienteId === cliente.id), // percorre TODOS os pedidos, para CADA cliente
  }));
}
```

Reescreva-a numa versão O(n+m), pré-processando os pedidos num `Map` (curso de Ciência da Computação (Estruturas de Dados Avançadas)) que agrupa por `clienteId` **antes** do `.map()` dos clientes (revise o exercício de agrupamento por categoria do módulo 05, se precisar). Compare o tempo das duas versões com 3000 clientes e 20000 pedidos, usando `console.time`.
