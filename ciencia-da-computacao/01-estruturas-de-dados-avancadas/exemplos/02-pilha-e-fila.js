// Exemplo 2 — Pilha (Stack, LIFO) e Fila (Queue, FIFO)

class Pilha {
  #itens = [];

  empilhar(item) {
    this.#itens.push(item);
  }

  desempilhar() {
    return this.#itens.pop();
  }

  topo() {
    return this.#itens[this.#itens.length - 1];
  }

  estaVazia() {
    return this.#itens.length === 0;
  }
}

class Fila {
  #itens = [];

  enfileirar(item) {
    this.#itens.push(item);
  }

  desenfileirar() {
    return this.#itens.shift();
  }

  primeiro() {
    return this.#itens[0];
  }

  estaVazia() {
    return this.#itens.length === 0;
  }
}

const pilha = new Pilha();
pilha.empilhar(1);
pilha.empilhar(2);
pilha.empilhar(3);
console.log("pilha.desempilhar():", pilha.desempilhar()); // 3
console.log("pilha.topo():", pilha.topo());               // 2

const fila = new Fila();
fila.enfileirar("cliente 1");
fila.enfileirar("cliente 2");
console.log("fila.desenfileirar():", fila.desenfileirar()); // "cliente 1"
console.log("fila.primeiro():", fila.primeiro());           // "cliente 2"

// Rode com: node 02-pilha-e-fila.js
