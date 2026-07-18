# Módulo 07 — Programação Orientada a Objetos em JavaScript

## Objetivo do módulo

Até aqui modelamos dados soltos (variáveis, objetos literais avulsos). POO é uma forma de organizar código em torno de **objetos que combinam dados (propriedades) e comportamento (métodos)**, modelando entidades do mundo real (um usuário, um produto, um pedido). É a base da maioria dos sistemas profissionais em JS.

## 1. Objetos literais (revisão) e seus limites

```js
const usuario1 = { nome: "Ana", saudar() { return `Olá, ${this.nome}`; } };
const usuario2 = { nome: "Beto", saudar() { return `Olá, ${this.nome}`; } };
```

Funciona, mas repete a estrutura toda vez que criamos um "tipo" de objeto novo. POO resolve isso com um **molde** (classe) que descreve a estrutura uma vez, e permite criar quantas **instâncias** quiser a partir dele.

## 2. Classes

```js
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
```

- `class Usuario` declara o **molde**.
- `constructor` é chamado automaticamente quando usamos `new` — é onde inicializamos as propriedades da instância.
- `this` dentro de um método se refere **à instância que chamou o método** (`ana`, no primeiro caso).
- Métodos são compartilhados entre todas as instâncias (não são recriados a cada `new`) — isso é feito através de **protótipos** (seção 6).

## 3. `this` — a regra prática

`this` é o ponto que mais confunde iniciantes. Regra prática: **`this` é o objeto à esquerda do ponto na hora da chamada.**

```js
const ana2 = new Usuario("Ana", "ana@email.com");
ana2.saudar(); // this = ana2, porque é "ana2.saudar()"

const funcaoSolta = ana2.saudar;
// funcaoSolta(); // ERRO ou "this" indefinido — perdemos o "ana2." na chamada
```

Arrow functions **não têm seu próprio `this`** — elas usam o `this` do escopo onde foram escritas. Isso é útil dentro de callbacks (ex: `setTimeout`), mas é uma armadilha se usado como método direto de uma classe (evite arrow function como método de classe se depender de `this`).

## 4. Encapsulamento e campos privados

Encapsulamento = esconder detalhes internos, expondo só o necessário através de métodos. JS moderno tem campos privados de verdade com `#`:

```js
class ContaBancaria {
  #saldo; // campo privado — só acessível DENTRO da classe

  constructor(saldoInicial) {
    this.#saldo = saldoInicial;
  }

  depositar(valor) {
    if (valor <= 0) throw new Error("Valor de depósito deve ser positivo");
    this.#saldo += valor;
    return this.#saldo;
  }

  sacar(valor) {
    if (valor > this.#saldo) throw new Error("Saldo insuficiente");
    this.#saldo -= valor;
    return this.#saldo;
  }

  get saldo() { // getter — permite ler como propriedade, sem parênteses
    return this.#saldo;
  }
}

const conta = new ContaBancaria(100);
console.log(conta.saldo);      // 100 (usa o getter, sem "()")
conta.depositar(50);
console.log(conta.saldo);      // 150
// console.log(conta.#saldo);  // SyntaxError: campo privado, inacessível de fora
```

`get`/`set` (getters/setters) permitem controlar leitura e escrita de uma propriedade como se fosse um atributo comum, mas passando por lógica customizada (validação, cálculo, etc).

## 5. Herança (`extends` / `super`)

Herança modela uma relação "é um tipo de" (Gerente **é um tipo de** Funcionário):

```js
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
    super(nome, salario); // chama o constructor da classe "pai" (Funcionario)
    this.equipe = equipe;
  }

  descricao() {
    return `${super.descricao()} e gerencia ${this.equipe.length} pessoa(s)`;
    // super.descricao() chama o método original da classe pai
  }
}

const gerente = new Gerente("Carla", 8000, ["Ana", "Beto"]);
console.log(gerente.descricao());
// "Carla ganha R$8000 e gerencia 2 pessoa(s)"
```

- `extends` estabelece a relação de herança.
- `super(...)` no constructor **deve** ser chamado antes de usar `this`, e executa o constructor da classe pai.
- `super.metodo()` chama a versão do método na classe pai (útil para "estender" em vez de substituir completamente).

## 6. Como funciona por baixo: protótipos

Classes em JS são, por baixo dos panos, açúcar sintático sobre o **sistema de protótipos**. Todo objeto tem um link interno para outro objeto (seu protótipo), de onde "herda" propriedades e métodos.

```js
console.log(ana instanceof Usuario); // true
console.log(Object.getPrototypeOf(ana) === Usuario.prototype); // true

// Métodos de classe vivem no protótipo, não em cada instância:
console.log(ana.hasOwnProperty("nome"));    // true — propriedade própria da instância
console.log(ana.hasOwnProperty("saudar"));  // false — "saudar" vive no protótipo, é compartilhado
```

Entender isso explica por que criar 1 milhão de instâncias de `Usuario` não duplica o método `saudar` 1 milhão de vezes na memória — ele existe **uma vez**, no protótipo, e todas as instâncias "apontam" para ele.

## 7. Membros estáticos

`static` define propriedades/métodos que pertencem à **classe em si**, não a cada instância — usados para funcionalidades "utilitárias" relacionadas à classe:

```js
class Usuario {
  static quantidadeCriada = 0;

  constructor(nome) {
    this.nome = nome;
    Usuario.quantidadeCriada++;
  }

  static criarConvidado() {
    return new Usuario("Convidado");
  }
}

new Usuario("Ana");
new Usuario("Beto");
console.log(Usuario.quantidadeCriada); // 2

const convidado = Usuario.criarConvidado();
console.log(convidado.nome); // "Convidado"
```

## 8. Composição vs herança

Herança modela "é um tipo de"; **composição** modela "tem um/contém um" — montar um objeto combinando pedaços menores, em vez de criar uma árvore profunda de heranças.

```js
// Em vez de "PatoComAsasEQuePodeNadar extends Ave extends Animal extends ...",
// composição monta o comportamento a partir de "peças":
const podeVoar = (obj) => ({ ...obj, voar: () => `${obj.nome} está voando` });
const podeNadar = (obj) => ({ ...obj, nadar: () => `${obj.nome} está nadando` });

let pato = { nome: "Pato" };
pato = podeVoar(pato);
pato = podeNadar(pato);

console.log(pato.voar());  // "Pato está voando"
console.log(pato.nadar()); // "Pato está nadando"
```

> Regra prática usada por times experientes: **"favoreça composição sobre herança"**. Herança profunda (várias camadas de `extends`) tende a ficar rígida e difícil de mudar depois — cada nível impõe regras aos níveis abaixo. Composição é mais flexível: você monta o comportamento combinando pedaços independentes. Isso será retomado com mais detalhe no curso de Engenharia de Software (Arquitetura de Software).

## Resumo do módulo

- Classe = molde; instância (`new`) = objeto criado a partir do molde.
- `this` = o objeto à esquerda do ponto na chamada do método.
- Campos privados (`#campo`) + getters/setters implementam encapsulamento de verdade.
- `extends`/`super` implementam herança ("é um tipo de").
- Por baixo dos panos, tudo isso é o sistema de protótipos do JS.
- `static` para membros da classe, não da instância.
- Composição ("tem um") costuma ser preferível a herança profunda.
