// Solução 01 — Verificador de parênteses balanceados
//
// Raciocínio: uma pilha é a estrutura natural aqui porque "o último parêntese
// aberto precisa ser o primeiro a ser fechado" — exatamente o comportamento
// LIFO. Ao encontrar ")", checamos IMEDIATAMENTE se há algo para desempilhar;
// se a pilha já estiver vazia, sabemos na hora que está desbalanceado, sem
// precisar terminar de percorrer o resto da string.

class Pilha {
  #itens = [];
  empilhar(item) { this.#itens.push(item); }
  desempilhar() { return this.#itens.pop(); }
  estaVazia() { return this.#itens.length === 0; }
}

function parentesesBalanceados(texto) {
  const pilha = new Pilha();

  for (const caractere of texto) {
    if (caractere === "(") {
      pilha.empilhar(caractere);
    } else if (caractere === ")") {
      if (pilha.estaVazia()) {
        return false; // fechou sem ter aberto
      }
      pilha.desempilhar();
    }
  }

  return pilha.estaVazia(); // se sobrou algo, faltou fechar
}

console.log(parentesesBalanceados("(a + b) * (c - d)")); // true
console.log(parentesesBalanceados("(a + b"));             // false
console.log(parentesesBalanceados("a + b)"));              // false
console.log(parentesesBalanceados("((a + b) * c)"));       // true
