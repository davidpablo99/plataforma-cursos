// Exemplo 2 — Erros customizados com extends Error

class SaldoInsuficienteError extends Error {
  constructor(saldoAtual, valorSolicitado) {
    super(`Saldo insuficiente: disponível R$${saldoAtual}, solicitado R$${valorSolicitado}`);
    this.name = "SaldoInsuficienteError";
    this.saldoAtual = saldoAtual;
    this.valorSolicitado = valorSolicitado;
  }
}

function sacar(saldo, valor) {
  if (valor > saldo) {
    throw new SaldoInsuficienteError(saldo, valor);
  }
  return saldo - valor;
}

try {
  sacar(100, 500);
} catch (erro) {
  if (erro instanceof SaldoInsuficienteError) {
    console.log("Erro de negócio:", erro.message);
    console.log("Faltou:", erro.valorSolicitado - erro.saldoAtual);
  } else {
    throw erro; // erro inesperado, deixa "subir"
  }
}

// Distinguindo tipos de erro nativos
function testarTipo(valor) {
  try {
    valor.metodoQueNaoExiste();
  } catch (erro) {
    if (erro instanceof TypeError) {
      console.log("TypeError capturado:", erro.message);
    }
  }
}
testarTipo(42);

// Rode com: node 02-erros-customizados.js
