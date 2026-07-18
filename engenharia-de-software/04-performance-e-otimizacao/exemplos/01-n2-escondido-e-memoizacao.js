// Exemplo 1 — O(n²) escondido em código "real" e memoização

function anexarNomeCliente(pedidos, clientes) {
  return pedidos.map((pedido) => {
    const cliente = clientes.find((c) => c.id === pedido.clienteId);
    return { ...pedido, nomeCliente: cliente?.nome };
  });
}

function anexarNomeClienteRapido(pedidos, clientes) {
  const clientesPorId = new Map(clientes.map((c) => [c.id, c]));
  return pedidos.map((pedido) => ({
    ...pedido,
    nomeCliente: clientesPorId.get(pedido.clienteId)?.nome,
  }));
}

const clientes = Array.from({ length: 5000 }, (_, i) => ({ id: i, nome: `Cliente ${i}` }));
const pedidos = Array.from({ length: 5000 }, (_, i) => ({ id: i, clienteId: i }));

console.time("anexarNomeCliente (O(n²))");
anexarNomeCliente(pedidos, clientes);
console.timeEnd("anexarNomeCliente (O(n²))");

console.time("anexarNomeClienteRapido (O(n))");
anexarNomeClienteRapido(pedidos, clientes);
console.timeEnd("anexarNomeClienteRapido (O(n))");

// Memoização
function memoizar(funcao) {
  const cache = new Map();
  return function (...args) {
    const chave = JSON.stringify(args);
    if (cache.has(chave)) return cache.get(chave);
    const resultado = funcao(...args);
    cache.set(chave, resultado);
    return resultado;
  };
}

function calculoPesado(n) {
  let resultado = 0;
  for (let i = 0; i < 1_000_000; i++) resultado += Math.sqrt(i) * n;
  return resultado;
}

const calculoPesadoMemoizado = memoizar(calculoPesado);

console.time("primeira chamada");
calculoPesadoMemoizado(5);
console.timeEnd("primeira chamada");

console.time("segunda chamada (cache)");
calculoPesadoMemoizado(5);
console.timeEnd("segunda chamada (cache)");

// Rode com: node 01-n2-escondido-e-memoizacao.js
