// Exemplo 3 — Objetos: básico, métodos e percorrimento

const pessoa = {
  nome: "Ana",
  idade: 25,
  ativo: true,
};

console.log(pessoa.nome);      // "Ana"
console.log(pessoa["idade"]);  // 25

pessoa.idade = 26;
pessoa.cidade = "São Paulo";
delete pessoa.ativo;
console.log(pessoa); // { nome: "Ana", idade: 26, cidade: "São Paulo" }

// Método dentro de objeto, usando "this" (aprofundado no módulo 07)
const calculadora = {
  valor: 0,
  somar(n) {
    this.valor += n;
    return this.valor;
  },
};

console.log(calculadora.somar(5)); // 5
console.log(calculadora.somar(3)); // 8

// Percorrendo um objeto
const produto = { nome: "Notebook", preco: 3500, estoque: 12 };

for (const chave in produto) {
  console.log(`${chave}: ${produto[chave]}`);
}

console.log(Object.keys(produto));    // ["nome", "preco", "estoque"]
console.log(Object.values(produto));  // ["Notebook", 3500, 12]
console.log(Object.entries(produto)); // [["nome","Notebook"], ["preco",3500], ["estoque",12]]

// Rode com: node 03-objetos-basico.js
