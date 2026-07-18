# Módulo 02 — Fundamentos de JavaScript

## Objetivo do módulo

Agora que o raciocínio lógico está treinado (módulo 01), este módulo ensina a **sintaxe básica** do JavaScript: como declarar variáveis, quais tipos de dados existem, e como usar os operadores. É o vocabulário que vamos usar em todos os módulos seguintes.

## 1. Declarando variáveis: `let`, `const` e `var`

```js
let idade = 25;       // pode ser reatribuída depois
const nome = "Ana";   // não pode ser reatribuída
var cidade = "SP";    // forma antiga, evite em código novo
```

- **`const`**: use por padrão. Comunica "esse valor não muda". Se tentar reatribuir, dá erro — o que é bom, evita bugs.
- **`let`**: use quando o valor **precisa** mudar (contador de loop, acumulador, etc).
- **`var`**: existe por compatibilidade histórica, tem regras de escopo confusas (função, não bloco — ver módulo 04). **Não use em código novo.**

> Regra prática para a aula: comece toda variável como `const`; só troque para `let` se o código pedir erro de reatribuição.

### Nomeando variáveis

- `camelCase` é a convenção do JS (`nomeCompleto`, não `nome_completo`).
- Nomes devem dizer **o que** a variável guarda (`idadeUsuario`, não `x` ou `dado1`).
- Não pode começar com número, não pode ter espaço, é case-sensitive (`nome` ≠ `Nome`).

## 2. Tipos primitivos

JavaScript tem 7 tipos primitivos + objetos. Os essenciais para começar:

| Tipo | Exemplo | Descrição |
|---|---|---|
| `number` | `42`, `3.14`, `-7` | Não existe separação entre inteiro e decimal (tudo é `number`) |
| `string` | `"texto"`, `'texto'`, `` `texto` `` | Texto, entre aspas simples, duplas ou crase |
| `boolean` | `true`, `false` | Verdadeiro ou falso |
| `undefined` | — | Variável declarada mas sem valor atribuído |
| `null` | — | Ausência **intencional** de valor (você define isso explicitamente) |
| `bigint` | `10n` | Números inteiros muito grandes (raro no dia a dia) |
| `symbol` | — | Identificador único (raro no dia a dia, mencionar que existe) |

Use `typeof` para descobrir o tipo de um valor:

```js
console.log(typeof 42);          // "number"
console.log(typeof "oi");        // "string"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object" — isso é uma pegadinha histórica da linguagem!
```

### `undefined` x `null`

- `undefined` = "ninguém disse nada ainda" (o padrão do JS quando falta valor).
- `null` = "eu, programador, digo explicitamente que não tem valor aqui".

```js
let a;             // a é undefined (esqueceram de atribuir)
let b = null;      // b é null (decisão consciente de "vazio")
```

## 3. Template strings (crase)

Forma moderna de montar texto com variáveis dentro, sem concatenar com `+`:

```js
const nome = "Ana";
const idade = 25;

// Jeito antigo:
console.log("Meu nome é " + nome + " e eu tenho " + idade + " anos.");

// Jeito moderno (template string):
console.log(`Meu nome é ${nome} e eu tenho ${idade} anos.`);
```

Dentro de `${...}` pode colocar qualquer expressão, inclusive contas: `` `Total: ${preco * quantidade}` ``.

## 4. Operadores aritméticos

```js
10 + 3   // 13 — soma
10 - 3   // 7  — subtração
10 * 3   // 30 — multiplicação
10 / 3   // 3.333... — divisão
10 % 3   // 1  — resto da divisão (módulo) — usado para par/ímpar, ciclos, etc.
10 ** 2  // 100 — potência
```

Atalhos de atribuição:
```js
let total = 10;
total += 5;  // total = total + 5 → 15
total -= 3;  // 12
total *= 2;  // 24
total++;     // 25 (incrementa 1)
total--;     // 24 (decrementa 1)
```

## 5. Operadores de comparação

```js
5 == "5"    // true  — compara só o VALOR, convertendo tipos (evite usar)
5 === "5"   // false — compara valor E tipo (use sempre este)
5 != "5"    // false
5 !== "5"   // true
10 > 5      // true
10 <= 10    // true
```

> **Regra de ouro:** sempre use `===` e `!==`, nunca `==`/`!=`. A comparação "solta" (`==`) faz conversões de tipo que geram bugs difíceis de rastrear (ex: `0 == ""` é `true`, `null == undefined` é `true`). Isso será revisitado no módulo 08 como fonte clássica de bugs.

## 6. Operadores lógicos

```js
true && false   // false — E (AND): as duas precisam ser verdadeiras
true || false   // true  — OU (OR): pelo menos uma precisa ser verdadeira
!true           // false — NÃO (NOT): inverte o valor
```

Exemplo prático:
```js
const idade = 20;
const temCarteira = true;

if (idade >= 18 && temCarteira) {
  console.log("Pode dirigir");
}
```

## 7. Truthy e falsy (valores "verdadeiros" e "falsos" na prática)

Em condições (`if`, `&&`, `||`), o JS converte qualquer valor para `true` ou `false`. Os únicos valores **falsy** são:

```
false, 0, "", null, undefined, NaN
```

**Todo o resto é truthy** — inclusive `"0"` (string com o caractere zero), arrays vazios `[]` e objetos vazios `{}`.

```js
if ("") console.log("não aparece");     // string vazia é falsy
if ("0") console.log("aparece!");       // string "0" é truthy (tem um caractere)
if ([]) console.log("aparece!");        // array vazio é truthy
```

Esse comportamento é usado (e abusado) em código JS real — vale mostrar exemplos claros para não virar "mágica".

## 8. Conversão de tipos (coerção)

```js
Number("42")      // 42
Number("abc")     // NaN (Not a Number)
String(42)        // "42"
Boolean(0)        // false
Boolean("texto")  // true

"5" + 3           // "53"  — string "gruda" com number vira string
"5" - 3           // 2     — com "-", "*", "/" o JS tenta converter para number
```

> O operador `+` com strings **concatena**; os outros operadores aritméticos **convertem para número**. Essa inconsistência é uma das maiores fontes de bugs para iniciantes — vale testar ao vivo vários casos.

## 9. Comentários

```js
// Comentário de uma linha

/*
  Comentário
  de várias linhas
*/
```

Boas práticas de comentário serão aprofundadas no curso de Engenharia de Software (Clean Code e Boas Práticas) — regra geral: comente o **porquê**, não o **o quê** (o código já diz o que faz, se estiver bem escrito).

## Resumo do módulo

- `const` por padrão, `let` quando precisa mudar, nunca `var`.
- 7 tipos primitivos; os essenciais no dia a dia: number, string, boolean, undefined, null.
- Sempre `===`/`!==`, nunca `==`/`!=`.
- Template strings (`` `${variavel}` ``) para montar texto.
- Truthy/falsy: só `false, 0, "", null, undefined, NaN` são falsy.
