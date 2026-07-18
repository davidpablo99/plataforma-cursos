# Módulo 06 — Strings, números e datas

## Objetivo do módulo

Depois de arrays e objetos, este módulo fecha o "ferramental do dia a dia": manipular texto, fazer contas com precisão e trabalhar com datas — três tarefas que aparecem em praticamente qualquer aplicação real (formulários, relatórios, agendamentos).

## 1. Strings — métodos essenciais

```js
const texto = "  JavaScript é incrível  ";

console.log(texto.length);              // 25 (conta os espaços também)
console.log(texto.trim());              // "JavaScript é incrível" (remove espaços das pontas)
console.log(texto.toUpperCase());       // "  JAVASCRIPT É INCRÍVEL  "
console.log(texto.toLowerCase());       // "  javascript é incrível  "
console.log(texto.includes("Script"));  // true
console.log(texto.indexOf("é"));        // posição onde "é" aparece (-1 se não encontrar)
console.log(texto.trim().split(" "));   // ["JavaScript", "é", "incrível"]
console.log(texto.trim().replace("incrível", "poderoso")); // troca a primeira ocorrência
console.log(texto.trim().replaceAll("i", "I"));            // troca TODAS as ocorrências
```

### Recortando strings

```js
const frase = "JavaScript";
console.log(frase.slice(0, 4));   // "Java" (do índice 0 até o 4, exclusive)
console.log(frase.slice(-6));     // "Script" (últimos 6 caracteres, contando do fim)
console.log(frase.charAt(0));     // "J"
console.log(frase[0]);            // "J" (strings também aceitam colchete)
```

### Preenchendo strings (útil para formatação)

```js
console.log("7".padStart(2, "0"));  // "07" — útil para horas/minutos/dias com 2 dígitos
console.log("7".padEnd(4, "*"));    // "7***"
```

### Template strings (revisão do módulo 02) com métodos encadeados

```js
const nome = "  ana  ";
console.log(`Bem-vinda, ${nome.trim().charAt(0).toUpperCase() + nome.trim().slice(1)}!`);
// "Bem-vinda, Ana!"
```

## 2. Números — métodos e o objeto `Math`

```js
console.log((3.14159).toFixed(2));   // "3.14" (arredonda e devolve STRING)
console.log(Number.isInteger(5));    // true
console.log(Number.isInteger(5.5));  // false
console.log(Number.isNaN(NaN));      // true (mais seguro que isNaN() global)

console.log(parseInt("42px"));       // 42 — extrai o número do início da string
console.log(parseFloat("3.14kg"));   // 3.14
```

`Math` é um objeto embutido com constantes e funções matemáticas:

```js
console.log(Math.round(4.5));   // 5  — arredonda
console.log(Math.floor(4.9));   // 4  — sempre arredonda para baixo
console.log(Math.ceil(4.1));    // 5  — sempre arredonda para cima
console.log(Math.abs(-7));      // 7  — valor absoluto
console.log(Math.max(3, 7, 2)); // 7
console.log(Math.min(3, 7, 2)); // 2
console.log(Math.pow(2, 10));   // 1024 (equivalente a 2 ** 10)
console.log(Math.random());     // número aleatório entre 0 (inclusive) e 1 (exclusive)
```

### Gerando um número inteiro aleatório num intervalo (padrão muito usado)

```js
function numeroAleatorioEntre(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(numeroAleatorioEntre(1, 6)); // simula um dado de 6 faces
```

### Cuidado com ponto flutuante

```js
console.log(0.1 + 0.2); // 0.30000000000000004 — não é bug do JS, é limitação universal de números de ponto flutuante (IEEE 754)
console.log((0.1 + 0.2).toFixed(2)); // "0.30" — contorno prático para exibição
```

Nunca compare valores decimais com `===` diretamente em cálculos financeiros — prefira arredondar antes de comparar, ou trabalhar em centavos (inteiros).

## 3. Datas — o objeto `Date`

```js
const agora = new Date();
console.log(agora); // data e hora atuais completas

const dataEspecifica = new Date(2026, 6, 17); // ATENÇÃO: mês começa em 0 (0=janeiro, 6=julho)
console.log(dataEspecifica);

console.log(agora.getFullYear());  // ano, ex: 2026
console.log(agora.getMonth());     // mês (0-11!)
console.log(agora.getDate());      // dia do mês (1-31)
console.log(agora.getDay());       // dia da semana (0=domingo, 6=sábado)
console.log(agora.getHours());     // hora (0-23)
```

### Formatando datas para exibição

```js
console.log(agora.toLocaleDateString("pt-BR"));                  // "17/07/2026"
console.log(agora.toLocaleDateString("pt-BR", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));
// "sexta-feira, 17 de julho de 2026"
```

### Diferença entre datas

```js
const inicio = new Date(2026, 0, 1);
const fim = new Date(2026, 11, 31);

const diferencaEmMilissegundos = fim - inicio; // subtrair datas dá o resultado em milissegundos
const diferencaEmDias = diferencaEmMilissegundos / (1000 * 60 * 60 * 24);

console.log(diferencaEmDias); // ~364
```

> `Date` do JavaScript é notoriamente incômodo (mês começando em 0 é a pegadinha mais famosa). Para projetos reais com muita manipulação de data, é comum usar bibliotecas como `date-fns` ou `dayjs` — mencionadas de novo no módulo 10 (npm).

## Resumo do módulo

- Strings: `trim`, `slice`, `split`, `replace(All)`, `toUpperCase/toLowerCase`, `padStart/padEnd`.
- Números: `toFixed`, `Number.isInteger`, `parseInt/parseFloat`, e o objeto `Math` (`round`, `floor`, `ceil`, `random`, `max`, `min`).
- Ponto flutuante tem limitação de precisão — cuidado ao comparar decimais.
- `Date`: mês começa em 0, use `toLocaleDateString` para exibir de forma amigável, subtraia datas para obter diferença em milissegundos.
