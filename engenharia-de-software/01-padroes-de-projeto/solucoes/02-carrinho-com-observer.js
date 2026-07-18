// Solução 02 — Carrinho de compras com Observer
//
// Raciocínio: Carrinho HERDA de EmissorDeEventos porque, de fato, "um
// carrinho É um tipo de coisa que emite eventos" — diferente da Biblioteca
// do módulo 07 (que "tem" livros, não "é um" livro). A vantagem de reutilizar
// EmissorDeEventos por herança é não precisar reimplementar on()/emitir()
// aqui — o Carrinho ganha esse comportamento "de graça".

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

class Carrinho extends EmissorDeEventos {
  constructor() {
    super();
    this.itens = [];
    this.total = 0;
  }

  adicionarItem(item) {
    this.itens.push(item);
    this.total += item.preco;
    this.emitir("itemAdicionado", item);
  }
}

const carrinho = new Carrinho();

carrinho.on("itemAdicionado", (item) => {
  console.log(`Item adicionado: ${item.nome}`);
});

carrinho.on("itemAdicionado", () => {
  console.log(`Total atualizado: R$${carrinho.total.toFixed(2)}`);
});

carrinho.adicionarItem({ nome: "Caneta", preco: 2.5 });
carrinho.adicionarItem({ nome: "Notebook", preco: 3500 });
// Item adicionado: Caneta
// Total atualizado: R$2.50
// Item adicionado: Notebook
// Total atualizado: R$3502.50
