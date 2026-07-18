# Módulo 01 — Estruturas de dados avançadas

## Objetivo do módulo

Array e objeto (módulo 05) resolvem a maioria dos casos do dia a dia, mas existem estruturas especializadas — mais eficientes ou mais adequadas para problemas específicos. Este módulo apresenta `Map`, `Set`, e as estruturas clássicas de ciência da computação (pilha, fila, lista ligada, árvore), implementando algumas do zero para entender como funcionam por dentro.

## 1. `Map` — pares chave-valor com qualquer tipo de chave

Diferente de objeto literal (chaves sempre viram string), `Map` aceita **qualquer valor como chave** (objeto, função, número) e mantém a ordem de inserção.

```js
const usuario1 = { nome: "Ana" };
const usuario2 = { nome: "Beto" };

const pontuacoes = new Map();
pontuacoes.set(usuario1, 100);
pontuacoes.set(usuario2, 85);

console.log(pontuacoes.get(usuario1)); // 100
console.log(pontuacoes.size);          // 2
console.log(pontuacoes.has(usuario2)); // true

for (const [usuario, pontos] of pontuacoes) {
  console.log(usuario.nome, pontos);
}
```

Use `Map` quando as chaves não são strings simples, ou quando a ordem/tamanho (`.size`) importa de forma mais direta que em objeto comum.

## 2. `Set` — coleção de valores únicos

```js
const numeros = new Set([1, 2, 2, 3, 3, 3]);
console.log(numeros);      // Set(3) { 1, 2, 3 } — duplicados removidos automaticamente
console.log(numeros.size); // 3

numeros.add(4);
numeros.delete(1);
console.log(numeros.has(2)); // true

const array = [...numeros]; // convertendo de volta para array
```

Uso mais comum: **remover duplicados de um array** rapidamente:
```js
const comDuplicados = [1, 2, 2, 3, 1, 4];
const semDuplicados = [...new Set(comDuplicados)];
console.log(semDuplicados); // [1, 2, 3, 4]
```

## 3. Pilha (Stack) — LIFO (Last In, First Out)

O último elemento a entrar é o primeiro a sair — como uma pilha de pratos. Usada em: histórico de navegação (voltar), desfazer/refazer (undo/redo), chamadas de função (call stack do módulo 09!).

```js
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

const pilha = new Pilha();
pilha.empilhar(1);
pilha.empilhar(2);
pilha.empilhar(3);
console.log(pilha.desempilhar()); // 3 (o último que entrou foi o primeiro a sair)
console.log(pilha.topo());        // 2
```

## 4. Fila (Queue) — FIFO (First In, First Out)

O primeiro elemento a entrar é o primeiro a sair — como uma fila de banco. Usada em: processamento de tarefas em ordem, fila de impressão, mensagens entre sistemas.

```js
class Fila {
  #itens = [];

  enfileirar(item) {
    this.#itens.push(item);
  }

  desenfileirar() {
    return this.#itens.shift(); // remove do INÍCIO, diferente da pilha
  }

  primeiro() {
    return this.#itens[0];
  }

  estaVazia() {
    return this.#itens.length === 0;
  }
}

const fila = new Fila();
fila.enfileirar("cliente 1");
fila.enfileirar("cliente 2");
console.log(fila.desenfileirar()); // "cliente 1" (o primeiro que entrou)
```

> Nota de performance: `.shift()` em array é O(n) (desloca todos os itens) — para filas muito grandes em produção, estruturas mais eficientes (ou bibliotecas especializadas) seriam preferíveis. Complexidade será formalizada no módulo 02 deste curso (Algoritmos e Complexidade).

## 5. Lista ligada (Linked List)

Uma sequência de "nós", cada um apontando para o próximo — diferente de array, não usa posições contínuas de memória, e inserir/remover no início é muito rápido.

```js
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
```

Na prática, arrays do JS já são bem otimizados para a maioria dos casos — listas ligadas aparecem mais como conceito fundamental (e em entrevistas técnicas) do que no dia a dia de aplicações web comuns.

## 6. Árvore (Tree) — introdução

Estrutura hierárquica, onde cada nó pode ter vários "filhos" (ao contrário da lista ligada, que é linear). O DOM (módulo 11) é literalmente uma árvore! Um exemplo simples de árvore binária (cada nó tem no máximo 2 filhos):

```js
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

// Percorrendo (in-order: esquerda, raiz, direita) — usa recursão (módulo 04)
function percorrerInOrder(no, resultado = []) {
  if (no === null) return resultado;
  percorrerInOrder(no.esquerda, resultado);
  resultado.push(no.valor);
  percorrerInOrder(no.direita, resultado);
  return resultado;
}

console.log(percorrerInOrder(raiz)); // [5, 10, 15]
```

Árvores serão retomadas no módulo 02 deste curso (Algoritmos e Complexidade: busca binária) e reaparecem na vida real como: estrutura de pastas de arquivos, DOM, árvores de decisão, categorias de produtos aninhadas.

## Resumo do módulo

- `Map`: chave-valor com qualquer tipo de chave, mantém ordem de inserção.
- `Set`: valores únicos, ótimo para remover duplicados.
- Pilha (LIFO): último a entrar, primeiro a sair — histórico, undo/redo.
- Fila (FIFO): primeiro a entrar, primeiro a sair — processamento em ordem.
- Lista ligada: nós encadeados, inserção rápida no início.
- Árvore: estrutura hierárquica (DOM, pastas, categorias) — percorrida recursivamente.
