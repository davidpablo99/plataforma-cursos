# Módulo 04 — Funções

## Objetivo do módulo

Até aqui todo código roda "solto", de cima para baixo. Funções permitem **empacotar** um bloco de lógica, dar um nome a ele, e reutilizá-lo quantas vezes quisermos, com entradas diferentes. É a ferramenta mais importante para organizar código e evitar repetição.

## 1. Por que funções existem

Sem função, para calcular a média de 3 turmas diferentes você copiaria e colaria o mesmo cálculo três vezes. Com função, você escreve o cálculo **uma vez** e "chama" ele com dados diferentes:

```js
function calcularMedia(nota1, nota2, nota3) {
  return (nota1 + nota2 + nota3) / 3;
}

console.log(calcularMedia(8, 9, 7)); // 8
console.log(calcularMedia(5, 6, 5)); // 5.33...
```

- `nota1, nota2, nota3` são os **parâmetros** (as "gavetas" que a função espera receber).
- `8, 9, 7` são os **argumentos** (os valores reais passados na chamada).
- `return` devolve um valor para quem chamou a função — sem `return`, a função devolve `undefined`.

## 2. Três formas de escrever uma função

```js
// 1. Function declaration (forma clássica) — "sobe" para o topo do arquivo (hoisting)
function somar(a, b) {
  return a + b;
}

// 2. Function expression — a função vira o valor de uma variável
const subtrair = function (a, b) {
  return a - b;
};

// 3. Arrow function (forma moderna, mais enxuta)
const multiplicar = (a, b) => {
  return a * b;
};

// Arrow function com retorno implícito (uma linha só, sem chaves nem "return")
const dividir = (a, b) => a / b;
```

**Diferença prática de hoisting:** uma `function` declarada pode ser chamada **antes** de aparecer no arquivo; uma arrow function ou function expression, não (a variável precisa existir antes de ser usada). Recomendação: não dependa de hoisting — declare a função antes de usá-la, independente da forma escolhida.

## 3. Parâmetros com valor padrão

```js
function saudacao(nome = "visitante") {
  return `Olá, ${nome}!`;
}

console.log(saudacao());          // "Olá, visitante!"
console.log(saudacao("Carlos"));  // "Olá, Carlos!"
```

## 4. Rest parameters (número indefinido de argumentos)

```js
function somarTodos(...numeros) {
  let total = 0;
  for (const numero of numeros) {
    total += numero;
  }
  return total;
}

console.log(somarTodos(1, 2, 3));       // 6
console.log(somarTodos(1, 2, 3, 4, 5)); // 15
```

`...numeros` empacota **todos** os argumentos recebidos num array (arrays chegam com força no módulo 05).

## 5. Escopo (onde uma variável "existe")

- **Escopo global**: declarada fora de qualquer função/bloco, acessível em qualquer lugar do arquivo.
- **Escopo de função**: variáveis declaradas dentro de uma função só existem dentro dela.
- **Escopo de bloco**: `let`/`const` dentro de `{ }` (um `if`, um `for`) só existem dentro daquele bloco.

```js
const global = "eu existo em todo lugar";

function exemplo() {
  const local = "eu só existo aqui dentro";
  console.log(global); // funciona — a função "enxerga" o escopo de fora
  console.log(local);  // funciona — está no mesmo escopo
}

exemplo();
console.log(global); // funciona
console.log(local);  // ERRO: local não existe aqui fora — ReferenceError
```

> Regra prática: declare variáveis o mais "perto" possível de onde são usadas, no menor escopo possível. Isso evita que uma parte do código dependa (ou quebre) por causa de uma variável definida longe dali.

## 6. Closures (o conceito mais poderoso deste módulo)

Uma **closure** acontece quando uma função "lembra" das variáveis do escopo onde foi criada, mesmo depois que esse escopo já terminou de executar.

```js
function criarContador() {
  let contador = 0; // essa variável vai "viver" dentro da closure

  return function () {
    contador++;
    return contador;
  };
}

const contar = criarContador();
console.log(contar()); // 1
console.log(contar()); // 2
console.log(contar()); // 3
```

`criarContador()` já terminou de rodar, mas a função retornada continua tendo acesso à variável `contador` — ela "guardou" esse pedaço de memória com ela. Isso é usado para criar **estado privado** (um valor que só pode ser mudado através de funções específicas, sem ser acessado diretamente de fora) — vamos usar isso de novo no módulo 07 (POO) e no curso de Engenharia de Software (Padrões de Projeto: padrão Module).

## 7. Recursão

Uma função que **chama a si mesma** para resolver um problema quebrando ele em versões menores do mesmo problema. Toda recursão precisa de:
1. **Caso base**: a condição que faz a função parar de chamar a si mesma.
2. **Passo recursivo**: a chamada da função para uma versão "menor" do problema.

```js
function fatorial(n) {
  if (n <= 1) return 1;       // caso base
  return n * fatorial(n - 1); // passo recursivo
}

console.log(fatorial(5)); // 5 * 4 * 3 * 2 * 1 = 120
```

**Sem caso base, a recursão nunca para** e estoura a pilha de chamadas (`RangeError: Maximum call stack size exceeded`) — o equivalente recursivo de um loop infinito. Recursão será aprofundada com árvores e "dividir para conquistar" no curso de Ciência da Computação (Algoritmos e Complexidade).

## 8. Funções como valores (first-class functions)

Em JavaScript, funções são **valores como qualquer outro** — podem ser guardadas em variáveis, passadas como argumento para outras funções, e retornadas por outras funções.

```js
function processar(numero, operacao) {
  return operacao(numero); // "operacao" é uma função recebida como argumento
}

const dobro = (n) => n * 2;
const triplo = (n) => n * 3;

console.log(processar(5, dobro));  // 10
console.log(processar(5, triplo)); // 15
```

Uma função que recebe e/ou retorna outra função é chamada de **higher-order function** (função de ordem superior). Esse conceito é a base de `.map()`, `.filter()` e `.reduce()`, que vamos usar extensivamente no módulo 05.

## 9. Funções puras (preview)

Uma **função pura**: (1) sempre retorna o mesmo resultado para os mesmos argumentos, e (2) não modifica nada fora dela (não altera variáveis externas, não modifica o argumento recebido).

```js
// Pura: só depende dos argumentos, não altera nada externo
function somarPura(a, b) {
  return a + b;
}

// Impura: depende de algo externo (Date.now()) e o resultado muda a cada chamada
function comHoraAtual(a) {
  return a + Date.now();
}
```

Funções puras são mais fáceis de testar (curso de Engenharia de Software (Testes Automatizados)) e de raciocinar sobre — vamos aprofundar isso no curso de Engenharia de Software (Clean Code e Boas Práticas).

## Resumo do módulo

- Função = bloco de lógica nomeado e reutilizável, com parâmetros (entrada) e `return` (saída).
- 3 formas de declarar: function declaration, function expression, arrow function.
- Escopo: global, de função, de bloco — declare a variável no menor escopo possível.
- Closure: função "lembra" do escopo onde nasceu, mesmo depois que ele terminou.
- Recursão: função que chama a si mesma, sempre com um caso base.
- Funções são valores: podem ser passadas e retornadas por outras funções (higher-order functions).
