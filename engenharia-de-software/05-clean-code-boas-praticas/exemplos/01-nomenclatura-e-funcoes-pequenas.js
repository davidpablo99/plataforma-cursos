// Exemplo 1 — Nomenclatura e funções pequenas com um nível de abstração

// ANTES
function calc(a, b, t) {
  if (t === 1) return a + b;
  if (t === 2) return a - b;
}

// DEPOIS
function calcular(valorA, valorB, tipoOperacao) {
  if (tipoOperacao === "soma") return valorA + valorB;
  if (tipoOperacao === "subtracao") return valorA - valorB;
}

console.log(calcular(10, 5, "soma"));       // 15
console.log(calcular(10, 5, "subtracao"));  // 5

// Funções pequenas, cada uma com uma única responsabilidade
function validarPedido(pedido) {
  if (!pedido.itens || pedido.itens.length === 0) {
    throw new Error("Pedido vazio");
  }
}

function calcularSubtotal(itens) {
  return itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

function aplicarDesconto(valor, cupom) {
  if (!cupom) return valor;
  return valor * (1 - cupom.percentualDesconto / 100);
}

function processarPedido(pedido) {
  validarPedido(pedido);
  const subtotal = calcularSubtotal(pedido.itens);
  const total = aplicarDesconto(subtotal, pedido.cupom);
  console.log(`Pedido de ${pedido.cliente} processado: R$${total.toFixed(2)}`);
  return total;
}

processarPedido({
  cliente: "Ana",
  itens: [{ preco: 10, quantidade: 2 }, { preco: 5, quantidade: 3 }],
  cupom: { percentualDesconto: 10 },
});

// Rode com: node 01-nomenclatura-e-funcoes-pequenas.js
