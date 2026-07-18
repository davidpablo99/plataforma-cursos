// Exemplo 2 — Encapsulamento com campos privados e getters

class ContaBancaria {
  #saldo; // campo privado — só acessível dentro da classe

  constructor(saldoInicial) {
    this.#saldo = saldoInicial;
  }

  depositar(valor) {
    if (valor <= 0) throw new Error("Valor de depósito deve ser positivo");
    this.#saldo += valor;
    return this.#saldo;
  }

  sacar(valor) {
    if (valor > this.#saldo) throw new Error("Saldo insuficiente");
    this.#saldo -= valor;
    return this.#saldo;
  }

  get saldo() {
    return this.#saldo;
  }
}

const conta = new ContaBancaria(100);
console.log(conta.saldo); // 100

conta.depositar(50);
console.log(conta.saldo); // 150

try {
  conta.sacar(1000);
} catch (erro) {
  console.log("Erro ao sacar:", erro.message);
}

// Descomente para ver o erro de acesso a campo privado:
// console.log(conta.#saldo); // SyntaxError

// Rode com: node 02-encapsulamento.js
