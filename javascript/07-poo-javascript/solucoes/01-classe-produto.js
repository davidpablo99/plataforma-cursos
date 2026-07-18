// Solução 01 — Classe Produto
//
// Raciocínio: a validação de estoque insuficiente fica DENTRO do método
// vender() — é o próprio objeto que protege seu estado interno, em vez de
// confiar que quem chama o método vai lembrar de validar antes. Isso é
// encapsulamento na prática: a classe é responsável por manter seus próprios
// dados consistentes.

class Produto {
  constructor(nome, preco, estoque) {
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
  }

  vender(quantidade) {
    if (quantidade > this.estoque) {
      throw new Error("Estoque insuficiente");
    }
    this.estoque -= quantidade;
    return this.estoque;
  }

  get valorTotalEmEstoque() {
    return this.preco * this.estoque;
  }
}

const notebook = new Produto("Notebook", 3500, 10);
console.log(notebook.valorTotalEmEstoque); // 35000
console.log(notebook.vender(3));           // 7
console.log(notebook.valorTotalEmEstoque); // 24500

try {
  notebook.vender(100);
} catch (erro) {
  console.log("Erro:", erro.message); // "Estoque insuficiente"
}
