// Exemplo 3 — Observer e Decorator

class EmissorDeEventos {
  #ouvintes = {};

  on(evento, callback) {
    if (!this.#ouvintes[evento]) this.#ouvintes[evento] = [];
    this.#ouvintes[evento].push(callback);
  }

  emitir(evento, dado) {
    (this.#ouvintes[evento] || []).forEach((callback) => callback(dado));
  }
}

const pedidos = new EmissorDeEventos();

pedidos.on("novoPedido", (pedido) => console.log("Enviar email para:", pedido.cliente));
pedidos.on("novoPedido", (pedido) => console.log("Atualizar estoque para:", pedido.produto));

pedidos.emitir("novoPedido", { cliente: "Ana", produto: "Notebook" });

// Decorator: envolver uma função original com comportamento extra
function comLog(funcaoOriginal) {
  return function (...args) {
    console.log("Chamando com argumentos:", args);
    const resultado = funcaoOriginal(...args);
    console.log("Resultado:", resultado);
    return resultado;
  };
}

function somar(a, b) {
  return a + b;
}

const somarComLog = comLog(somar);
somarComLog(2, 3);
console.log(somar(10, 20)); // a função original continua funcionando normalmente, sem log

// Rode com: node 03-observer-e-decorator.js
