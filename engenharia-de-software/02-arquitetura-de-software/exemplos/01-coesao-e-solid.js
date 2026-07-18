// Exemplo 1 — Coesão e o princípio da Responsabilidade Única (SRP)

// ANTES: baixa coesão, uma função fazendo 3 coisas não relacionadas
function processarPedidoRuim(pedido) {
  if (!pedido.itens.length) throw new Error("Pedido vazio");
  const total = pedido.itens.reduce((acc, item) => acc + item.preco, 0);
  console.log(`Enviando email de confirmação para ${pedido.cliente}`);
  return total;
}

// DEPOIS: cada função tem uma única responsabilidade
function validarPedido(pedido) {
  if (!pedido.itens.length) throw new Error("Pedido vazio");
}

function calcularTotal(pedido) {
  return pedido.itens.reduce((acc, item) => acc + item.preco, 0);
}

function enviarConfirmacao(pedido) {
  console.log(`Enviando email de confirmação para ${pedido.cliente}`);
}

function processarPedido(pedido) {
  validarPedido(pedido);
  const total = calcularTotal(pedido);
  enviarConfirmacao(pedido);
  return total;
}

const pedido = {
  cliente: "Ana",
  itens: [{ nome: "Caneta", preco: 2.5 }, { nome: "Caderno", preco: 15 }],
};

console.log(processarPedido(pedido)); // 17.5

// Vantagem prática: agora dá para testar calcularTotal() isoladamente,
// sem precisar simular envio de email (aprofundado no módulo 03 deste curso (Testes Automatizados)).

// Rode com: node 01-coesao-e-solid.js
