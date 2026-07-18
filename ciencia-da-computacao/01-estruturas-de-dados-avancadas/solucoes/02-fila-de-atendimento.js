// Solução 02 — Fila de atendimento com prioridade
//
// Raciocínio: em vez de tentar ordenar uma única fila toda vez (o que seria
// mais caro), mantemos DUAS filas simples separadas por categoria — cada uma
// já resolve sozinha a ordem "quem chegou primeiro" dentro do seu grupo. A
// "prioridade" vira só uma decisão de QUAL fila usar, tanto para entrar
// quanto para sair. É um padrão comum: trocar uma estrutura complexa por
// composição de estruturas simples.

class Fila {
  #itens = [];
  enfileirar(item) { this.#itens.push(item); }
  desenfileirar() { return this.#itens.shift(); }
  estaVazia() { return this.#itens.length === 0; }
}

class FilaComPrioridade {
  #urgentes = new Fila();
  #normais = new Fila();

  enfileirar(nome, prioridade) {
    if (prioridade === "urgente") {
      this.#urgentes.enfileirar(nome);
    } else {
      this.#normais.enfileirar(nome);
    }
  }

  desenfileirar() {
    if (!this.#urgentes.estaVazia()) {
      return this.#urgentes.desenfileirar();
    }
    return this.#normais.desenfileirar();
  }
}

const fila = new FilaComPrioridade();
fila.enfileirar("Ana", "normal");
fila.enfileirar("Beto", "urgente");
fila.enfileirar("Carla", "normal");
fila.enfileirar("Davi", "urgente");

console.log(fila.desenfileirar()); // "Beto"
console.log(fila.desenfileirar()); // "Davi"
console.log(fila.desenfileirar()); // "Ana"
console.log(fila.desenfileirar()); // "Carla"
