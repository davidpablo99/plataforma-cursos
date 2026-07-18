// Solução 01 — Otimizando busca de pedidos por cliente
//
// Raciocínio: em vez de perguntar, PARA CADA cliente, "quais pedidos são
// seus?" (o que revisita a lista de pedidos inteira várias vezes), fazemos
// UMA passada por todos os pedidos e organizamos eles num Map agrupado por
// clienteId (mesma técnica do exercício "agrupador por categoria" do módulo
// 05, só que com Map em vez de objeto). Depois, para cada cliente, a busca
// no Map é O(1) — o custo total cai de O(n×m) para O(n+m).

function pedidosPorClienteLento(clientes, pedidos) {
  return clientes.map((cliente) => ({
    cliente: cliente.nome,
    pedidos: pedidos.filter((p) => p.clienteId === cliente.id),
  }));
}

function pedidosPorClienteRapido(clientes, pedidos) {
  const pedidosAgrupados = new Map();
  for (const pedido of pedidos) {
    if (!pedidosAgrupados.has(pedido.clienteId)) {
      pedidosAgrupados.set(pedido.clienteId, []);
    }
    pedidosAgrupados.get(pedido.clienteId).push(pedido);
  }

  return clientes.map((cliente) => ({
    cliente: cliente.nome,
    pedidos: pedidosAgrupados.get(cliente.id) || [],
  }));
}

const clientes = Array.from({ length: 3000 }, (_, i) => ({ id: i, nome: `Cliente ${i}` }));
const pedidos = Array.from({ length: 20000 }, (_, i) => ({ id: i, clienteId: i % 3000 }));

console.time("lento (O(n×m))");
pedidosPorClienteLento(clientes, pedidos);
console.timeEnd("lento (O(n×m))");

console.time("rápido (O(n+m))");
pedidosPorClienteRapido(clientes, pedidos);
console.timeEnd("rápido (O(n+m))");
