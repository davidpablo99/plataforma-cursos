// Exemplo 3 — Lista ligada e árvore binária

class No {
  constructor(valor) {
    this.valor = valor;
    this.proximo = null;
  }
}

class ListaLigada {
  #cabeca = null;

  adicionarNoInicio(valor) {
    const novoNo = new No(valor);
    novoNo.proximo = this.#cabeca;
    this.#cabeca = novoNo;
  }

  paraArray() {
    const resultado = [];
    let atual = this.#cabeca;
    while (atual !== null) {
      resultado.push(atual.valor);
      atual = atual.proximo;
    }
    return resultado;
  }
}

const lista = new ListaLigada();
lista.adicionarNoInicio(3);
lista.adicionarNoInicio(2);
lista.adicionarNoInicio(1);
console.log(lista.paraArray()); // [1, 2, 3]

// Árvore binária
class NoArvore {
  constructor(valor) {
    this.valor = valor;
    this.esquerda = null;
    this.direita = null;
  }
}

const raiz = new NoArvore(10);
raiz.esquerda = new NoArvore(5);
raiz.direita = new NoArvore(15);
raiz.esquerda.esquerda = new NoArvore(2);

function percorrerInOrder(no, resultado = []) {
  if (no === null) return resultado;
  percorrerInOrder(no.esquerda, resultado);
  resultado.push(no.valor);
  percorrerInOrder(no.direita, resultado);
  return resultado;
}

console.log(percorrerInOrder(raiz)); // [2, 5, 10, 15] — sempre em ordem crescente!

// Rode com: node 03-lista-ligada-e-arvore.js
