// Exemplo 3 — Herança (extends/super) e protótipos

class Funcionario {
  constructor(nome, salario) {
    this.nome = nome;
    this.salario = salario;
  }

  descricao() {
    return `${this.nome} ganha R$${this.salario}`;
  }
}

class Gerente extends Funcionario {
  constructor(nome, salario, equipe) {
    super(nome, salario); // chama o constructor de Funcionario
    this.equipe = equipe;
  }

  descricao() {
    return `${super.descricao()} e gerencia ${this.equipe.length} pessoa(s)`;
  }
}

const gerente = new Gerente("Carla", 8000, ["Ana", "Beto"]);
console.log(gerente.descricao());
// "Carla ganha R$8000 e gerencia 2 pessoa(s)"

console.log(gerente instanceof Funcionario); // true — Gerente "é um tipo de" Funcionario
console.log(gerente instanceof Gerente);     // true

// Protótipos: métodos vivem no protótipo, não em cada instância
console.log(gerente.hasOwnProperty("nome"));      // true (propriedade própria)
console.log(gerente.hasOwnProperty("descricao")); // false (vive no protótipo)
console.log(Object.getPrototypeOf(gerente) === Gerente.prototype); // true

// Rode com: node 03-heranca-e-prototipos.js
