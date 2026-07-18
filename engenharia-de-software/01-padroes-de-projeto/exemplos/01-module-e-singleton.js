// Exemplo 1 — Module Pattern e Singleton

const contadorModulo = (function () {
  let contador = 0;

  function incrementar() {
    contador++;
    return contador;
  }

  function resetar() {
    contador = 0;
  }

  return { incrementar, resetar };
})();

console.log(contadorModulo.incrementar()); // 1
console.log(contadorModulo.incrementar()); // 2
contadorModulo.resetar();
console.log(contadorModulo.incrementar()); // 1

class Configuracao {
  static #instancia;

  constructor() {
    if (Configuracao.#instancia) {
      return Configuracao.#instancia;
    }
    this.tema = "claro";
    this.idioma = "pt-BR";
    Configuracao.#instancia = this;
  }
}

const config1 = new Configuracao();
const config2 = new Configuracao();
config1.tema = "escuro";
console.log(config2.tema);          // "escuro" — mesmo objeto
console.log(config1 === config2);   // true

// Rode com: node 01-module-e-singleton.js
