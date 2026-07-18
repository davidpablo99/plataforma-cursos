// Exemplo 1 — Classes básicas e o comportamento de "this"

class Usuario {
  constructor(nome, email) {
    this.nome = nome;
    this.email = email;
  }

  saudar() {
    return `Olá, ${this.nome}!`;
  }
}

const ana = new Usuario("Ana", "ana@email.com");
const beto = new Usuario("Beto", "beto@email.com");

console.log(ana.saudar());  // "Olá, Ana!"
console.log(beto.saudar()); // "Olá, Beto!"

// "this" é o objeto à esquerda do ponto NA HORA DA CHAMADA:
console.log(ana.saudar()); // this = ana, porque a chamada é "ana.saudar()"

// Se "soltarmos" o método da instância, perdemos a referência de "this":
const funcaoSolta = ana.saudar;
try {
  console.log(funcaoSolta()); // "this" não é mais "ana" -> erro ou undefined
} catch (erro) {
  console.log("Erro ao chamar função solta:", erro.message);
}

// Rode com: node 01-classes-e-this.js
