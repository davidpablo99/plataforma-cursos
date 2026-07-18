# Módulo 05 — Arrays e objetos

## Objetivo do módulo

Arrays e objetos são as duas estruturas de dados que você vai usar em praticamente todo código JavaScript. Array guarda uma **lista ordenada** de valores; objeto guarda valores associados a **nomes** (chaves). Este módulo cobre do básico até os métodos que substituem boa parte dos loops manuais do módulo 03.

## 1. Arrays — o básico

```js
const frutas = ["maçã", "banana", "uva"];

console.log(frutas[0]);        // "maçã" (índice começa em 0)
console.log(frutas.length);    // 3
console.log(frutas[frutas.length - 1]); // "uva" (último item)

frutas.push("pera");           // adiciona no fim -> ["maçã","banana","uva","pera"]
frutas.pop();                  // remove do fim -> volta a ter 3 itens
frutas.unshift("morango");     // adiciona no início
frutas.shift();                // remove do início
```

Percorrendo um array com `for` (jeito "manual", visto no módulo 03):
```js
for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}
```

Percorrendo com `for...of` (mais legível, não precisa de índice):
```js
for (const fruta of frutas) {
  console.log(fruta);
}
```

## 2. Os métodos de array que substituem loops manuais

Esses métodos são **higher-order functions** (módulo 04) — recebem uma função e a aplicam em cada item do array. Dominar esses quatro é uma virada de chave no seu código JS.

### `.forEach()` — repetir uma ação para cada item (sem gerar array novo)
```js
const numeros = [1, 2, 3, 4];
numeros.forEach((numero) => console.log(numero * 2)); // imprime 2, 4, 6, 8
```

### `.map()` — transformar cada item, gerando um **array novo** do mesmo tamanho
```js
const dobrados = numeros.map((numero) => numero * 2);
console.log(dobrados); // [2, 4, 6, 8] — "numeros" continua intacto
```

### `.filter()` — selecionar só os itens que passam num teste, gerando um array novo (do mesmo tamanho ou menor)
```js
const pares = numeros.filter((numero) => numero % 2 === 0);
console.log(pares); // [2, 4]
```

### `.reduce()` — "reduzir" o array inteiro a um único valor (soma, produto, objeto, o que for)
```js
const soma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
console.log(soma); // 10
```
`reduce` recebe uma função `(acumulador, itemAtual) => novoAcumulador` e um **valor inicial** do acumulador (o `0` no exemplo). É o método mais poderoso e o mais difícil de entender de início — vale treinar bastante.

### Outros métodos úteis
```js
numeros.find((n) => n > 2);       // 3 — primeiro item que passa no teste
numeros.some((n) => n > 3);       // true — existe ALGUM item que passa?
numeros.every((n) => n > 0);      // true — TODOS os itens passam?
numeros.includes(3);              // true — o array contém esse valor?
[...numeros].sort((a, b) => a - b); // ordena (sempre copie antes, sort muta o array original!)
numeros.join(", ");               // "1, 2, 3, 4" — vira uma string
```

> **Regra prática de quando usar qual:** precisa só repetir uma ação → `forEach`. Precisa transformar cada item → `map`. Precisa selecionar alguns itens → `filter`. Precisa chegar a um único valor final (soma, agrupamento, objeto) → `reduce`.

## 3. Desestruturação (destructuring) de arrays

```js
const coordenadas = [10, 20, 30];
const [x, y, z] = coordenadas;
console.log(x, y, z); // 10 20 30

const [primeiro, , terceiro] = coordenadas; // vírgula "pula" a posição do meio
console.log(primeiro, terceiro); // 10 30
```

## 4. Spread e rest em arrays

```js
const a = [1, 2, 3];
const b = [4, 5, 6];

const combinado = [...a, ...b];   // [1,2,3,4,5,6] — "espalha" os itens
const copia = [...a];             // cópia de verdade (não é a mesma referência)

function somarTudo(...numeros) {  // rest: empacota argumentos soltos num array
  return numeros.reduce((acc, n) => acc + n, 0);
}
console.log(somarTudo(1, 2, 3)); // 6
```

## 5. Objetos — o básico

```js
const pessoa = {
  nome: "Ana",
  idade: 25,
  ativo: true,
};

console.log(pessoa.nome);        // "Ana" (notação de ponto)
console.log(pessoa["idade"]);    // 25 (notação de colchete — útil quando a chave é dinâmica)

pessoa.idade = 26;               // altera um valor
pessoa.cidade = "São Paulo";     // adiciona uma propriedade nova
delete pessoa.ativo;             // remove uma propriedade
```

### Métodos dentro de um objeto

```js
const calculadora = {
  valor: 0,
  somar(n) {
    this.valor += n; // "this" se refere ao próprio objeto (aprofundado no módulo 07)
    return this.valor;
  },
};

console.log(calculadora.somar(5)); // 5
console.log(calculadora.somar(3)); // 8
```

## 6. Percorrendo um objeto

```js
const produto = { nome: "Notebook", preco: 3500, estoque: 12 };

for (const chave in produto) {
  console.log(`${chave}: ${produto[chave]}`);
}

console.log(Object.keys(produto));   // ["nome", "preco", "estoque"]
console.log(Object.values(produto)); // ["Notebook", 3500, 12]
console.log(Object.entries(produto)); // [["nome","Notebook"], ["preco",3500], ["estoque",12]]
```

`Object.entries()` combinado com `.map()`/`.filter()` permite tratar um objeto quase como um array de pares chave-valor — uma técnica comum em código JS real.

## 7. Desestruturação de objetos

```js
const usuario = { nome: "Carlos", email: "carlos@email.com", idade: 30 };

const { nome, email } = usuario;
console.log(nome, email); // "Carlos" "carlos@email.com"

const { idade: idadeDoUsuario } = usuario; // renomeando durante a desestruturação
console.log(idadeDoUsuario); // 30

function exibirUsuario({ nome, idade }) { // desestruturar direto no parâmetro
  console.log(`${nome}, ${idade} anos`);
}
exibirUsuario(usuario); // "Carlos, 30 anos"
```

## 8. Spread em objetos e imutabilidade

```js
const usuarioOriginal = { nome: "Ana", idade: 25 };
const usuarioAtualizado = { ...usuarioOriginal, idade: 26 }; // copia tudo, sobrescreve "idade"

console.log(usuarioOriginal);   // { nome: "Ana", idade: 25 } — não mudou
console.log(usuarioAtualizado); // { nome: "Ana", idade: 26 }
```

Esse padrão — **criar uma cópia atualizada em vez de alterar o objeto original** — é chamado de **imutabilidade** e é uma prática central em código JS moderno (especialmente em bibliotecas de UI como React). Reduz bugs causados por "alguém alterou o objeto em outro lugar do código sem eu perceber".

## 9. Arrays e objetos são referências (armadilha comum)

```js
const original = { valor: 1 };
const copiaErrada = original; // isso NÃO copia — as duas variáveis apontam para o MESMO objeto

copiaErrada.valor = 2;
console.log(original.valor); // 2 — o "original" também mudou!

const copiaCerta = { ...original }; // isso sim copia de verdade (cópia rasa/shallow)
copiaCerta.valor = 3;
console.log(original.valor); // continua 2 — agora são objetos diferentes
```

> Atenção: `{ ...original }` faz uma cópia **rasa** (shallow copy) — se o objeto tiver outro objeto/array dentro, esse "filho" continua sendo compartilhado. Cópias profundas serão discutidas quando necessário (ex: `structuredClone()`).

## 10. JSON — a "ponte" entre objetos e texto

```js
const objeto = { nome: "Ana", idade: 25 };

const textoJson = JSON.stringify(objeto); // '{"nome":"Ana","idade":25}' (vira string)
const objetoDeVolta = JSON.parse(textoJson); // volta a ser objeto

console.log(textoJson, typeof textoJson);       // string
console.log(objetoDeVolta, typeof objetoDeVolta); // object
```

JSON é o formato universal para trocar dados entre sistemas (APIs, arquivos) — vamos usá-lo bastante a partir do módulo 09 (assincronismo) e 16 (Node/backend).

## Resumo do módulo

- Array = lista ordenada; objeto = valores nomeados por chave.
- `map`/`filter`/`reduce`/`forEach` substituem a maioria dos loops manuais sobre arrays.
- Desestruturação e spread deixam o código mais enxuto e favorecem imutabilidade.
- Arrays e objetos são **referências** — copiar a variável não copia o conteúdo.
- JSON é o formato de texto usado para trocar objetos entre sistemas.
