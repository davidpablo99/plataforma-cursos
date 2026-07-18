// Exemplo 2 — Injeção de dependência

// ANTES: acoplado diretamente a um "gateway" específico
const stripeGatewayFalso = {
  cobrar(valor) {
    return `Cobrado R$${valor} via Stripe`;
  },
};

function processarPagamentoAcoplado(valor) {
  return stripeGatewayFalso.cobrar(valor); // "preso" ao Stripe, difícil de trocar/testar
}

// DEPOIS: a dependência é recebida de fora (injetada), não criada internamente
function processarPagamento(valor, gatewayDePagamento) {
  return gatewayDePagamento.cobrar(valor);
}

const paypalGatewayFalso = {
  cobrar(valor) {
    return `Cobrado R$${valor} via PayPal`;
  },
};

console.log(processarPagamento(100, stripeGatewayFalso)); // "Cobrado R$100 via Stripe"
console.log(processarPagamento(100, paypalGatewayFalso)); // "Cobrado R$100 via PayPal"

// Em um teste automatizado (módulo 03 deste curso (Testes Automatizados)), poderíamos injetar um gateway "fake"
// que só registra a chamada, sem cobrar nada de verdade:
const gatewayFalsoParaTeste = {
  chamadas: [],
  cobrar(valor) {
    this.chamadas.push(valor);
    return "ok";
  },
};
processarPagamento(50, gatewayFalsoParaTeste);
console.log(gatewayFalsoParaTeste.chamadas); // [50] — dá para verificar que foi chamado certo

// Rode com: node 02-injecao-de-dependencia.js
