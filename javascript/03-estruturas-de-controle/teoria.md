# Módulo 03 — Estruturas de controle

## Objetivo do módulo

Aqui a lógica do módulo 01 e a sintaxe do módulo 02 se encontram: vamos escrever **decisões** (`if`/`else`/`switch`) e **repetições** (`for`/`while`/`do-while`) de verdade em JavaScript.

## 1. `if` / `else if` / `else`

```js
const nota = 6;

if (nota >= 7) {
  console.log("aprovado");
} else if (nota >= 5) {
  console.log("recuperação");
} else {
  console.log("reprovado");
}
```

- `if` sempre roda **um** dos blocos, nunca mais de um.
- `else if` permite encadear várias condições — a primeira que for `true` "ganha", as demais nem são avaliadas.
- `else` é o "senão de todos os senões" — roda se nenhuma condição anterior foi verdadeira.

### `if` sem chaves (cuidado)

```js
if (nota >= 7) console.log("aprovado"); // funciona com 1 linha, mas evite — vira bug fácil ao adicionar uma 2ª linha depois
```

**Recomendação:** sempre use chaves `{ }`, mesmo para uma linha só. Evita o bug clássico de "achei que essa linha estava dentro do if".

## 2. Operador ternário

Forma resumida de um `if/else` que **retorna um valor**:

```js
const idade = 20;
const status = idade >= 18 ? "maior de idade" : "menor de idade";
```

Use ternário para decisões simples que produzem um valor. Para lógica mais complexa (múltiplos `if`, várias linhas), prefira `if/else` normal — ternário aninhado (`a ? b : c ? d : e`) é difícil de ler e deve ser evitado.

## 3. `switch`

Útil quando se compara **uma mesma variável** com vários valores possíveis:

```js
const diaSemana = 3;
let nome;

switch (diaSemana) {
  case 1:
    nome = "Domingo";
    break;
  case 2:
    nome = "Segunda";
    break;
  case 3:
    nome = "Terça";
    break;
  default:
    nome = "Dia inválido";
}

console.log(nome); // "Terça"
```

- `break` é essencial — sem ele, a execução "vaza" para o próximo `case` (chamado de *fallthrough*). Às vezes isso é usado de propósito (vários `case` para o mesmo resultado), mas o padrão é sempre usar `break`.
- `default` é o "senão" do switch — opcional, mas boa prática sempre incluir.

> Quando usar `switch` x `if/else if`: se você está comparando a mesma variável com muitos valores fixos, `switch` fica mais legível. Para condições complexas (`idade >= 18 && temCarteira`), use `if`.

## 4. Laço `for`

O laço mais usado quando **sabemos quantas vezes** repetir (ou temos um índice claro):

```js
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}
```

Anatomia do `for`:
```
for ( inicialização ; condição ; incremento ) { ... }
      let i = 0       i < 5      i++
```
1. **Inicialização**: roda uma vez, no início.
2. **Condição**: testada **antes** de cada volta; se `false`, o laço para.
3. **Bloco**: roda se a condição for `true`.
4. **Incremento**: roda **depois** de cada volta, antes de testar a condição de novo.

## 5. Laço `while`

Repete **enquanto uma condição for verdadeira** — usado quando não sabemos de antemão quantas voltas vão ocorrer:

```js
let saldo = 100;
let mes = 0;

while (saldo > 0) {
  saldo -= 30;
  mes++;
}

console.log(`Levou ${mes} meses para zerar o saldo`);
```

**Cuidado com loop infinito**: se a condição nunca virar `false`, o laço nunca para. Sempre garanta que algo dentro do laço eventualmente muda a condição.

## 6. Laço `do...while`

Igual ao `while`, mas testa a condição **depois** de rodar o bloco — ou seja, roda pelo menos uma vez, mesmo que a condição já comece falsa:

```js
let tentativas = 0;

do {
  tentativas++;
  console.log(`Tentativa ${tentativas}`);
} while (tentativas < 3);
```

Uso típico: menus interativos ("mostre o menu pelo menos uma vez, repita se o usuário não digitar uma opção válida").

## 7. `break` e `continue`

- **`break`**: interrompe o laço imediatamente, saindo dele.
- **`continue`**: pula para a próxima volta, ignorando o restante do código daquela iteração.

```js
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;       // para completamente ao chegar em 5
  console.log(i);            // imprime 1, 2, 3, 4
}

for (let i = 1; i <= 5; i++) {
  if (i % 2 === 0) continue; // pula os pares
  console.log(i);             // imprime 1, 3, 5
}
```

## 8. Laços aninhados

Um laço dentro do outro — visto conceitualmente no módulo 01 (tabuada). Em código:

```js
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`${i}-${j}`);
  }
}
// 1-1, 1-2, 1-3, 2-1, 2-2, 2-3, 3-1, 3-2, 3-3
```

Para cada volta do laço "de fora", o laço "de dentro" roda **completo**. Isso será muito usado ao percorrer estruturas bidimensionais (matrizes, tabuleiros) e, mais adiante, ao processar listas de listas.

## Resumo do módulo

- `if/else if/else` para decisões; ternário para decisões simples que retornam valor.
- `switch` quando comparamos a mesma variável com vários valores fixos (não esqueça o `break`).
- `for` quando sabemos quantas repetições; `while` quando dependemos de uma condição; `do-while` quando precisa rodar ao menos uma vez.
- `break` sai do laço; `continue` pula para a próxima volta.
- Laços aninhados = laço dentro de laço, útil para estruturas com duas dimensões.
