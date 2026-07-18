# Módulo 08 — Tratamento de erros e debugging

## Objetivo do módulo

Todo programa real encontra situações inesperadas: um arquivo que não existe, um valor inválido vindo do usuário, uma API fora do ar. Este módulo ensina a **lidar com erros de forma controlada** (em vez de deixar o programa quebrar) e a **investigar** problemas no código de forma sistemática.

## 1. `try` / `catch` / `finally`

```js
try {
  const resultado = JSON.parse("{ json inválido");
  console.log(resultado);
} catch (erro) {
  console.log("Algo deu errado:", erro.message);
} finally {
  console.log("Isso roda sempre, deu erro ou não.");
}
```

- **`try`**: bloco onde colocamos código que pode falhar.
- **`catch (erro)`**: roda **somente** se algo dentro do `try` lançar um erro. `erro` é o objeto de erro capturado.
- **`finally`**: roda sempre, com ou sem erro — útil para "limpeza" (fechar uma conexão, parar um loading).

> Não envolva TUDO em `try/catch` — só o código que realmente pode falhar de forma esperada (parsing, chamadas externas, operações arriscadas). `try/catch` em excesso esconde bugs de lógica que deveriam quebrar o programa e ser corrigidos, não silenciados.

## 2. `throw` — lançando seus próprios erros

```js
function dividir(a, b) {
  if (b === 0) {
    throw new Error("Não é possível dividir por zero");
  }
  return a / b;
}

try {
  dividir(10, 0);
} catch (erro) {
  console.log(erro.message); // "Não é possível dividir por zero"
}
```

`throw` interrompe a execução imediatamente (como um `return`, mas "explodindo" em vez de retornar) e "sobe" até encontrar um `catch` que trate esse erro. Se nenhum `catch` existir em nenhum nível, o programa encerra com o erro impresso.

## 3. Tipos de erro nativos do JS

| Erro | Quando acontece |
|---|---|
| `TypeError` | Operação num tipo errado (ex: chamar `.toUpperCase()` num number) |
| `ReferenceError` | Usar uma variável que não existe/não está no escopo |
| `SyntaxError` | Código com sintaxe inválida (geralmente pego antes de rodar) |
| `RangeError` | Valor fora do intervalo permitido (ex: recursão sem caso base) |

```js
console.log(typeof erro); // seria ReferenceError se "erro" não existisse aqui
```

## 4. Erros customizados (estendendo `Error`)

Reaproveitando POO (módulo 07), criamos tipos de erro específicos do nosso domínio:

```js
class SaldoInsuficienteError extends Error {
  constructor(saldoAtual, valorSolicitado) {
    super(`Saldo insuficiente: disponível R$${saldoAtual}, solicitado R$${valorSolicitado}`);
    this.name = "SaldoInsuficienteError";
    this.saldoAtual = saldoAtual;
    this.valorSolicitado = valorSolicitado;
  }
}

function sacar(saldo, valor) {
  if (valor > saldo) {
    throw new SaldoInsuficienteError(saldo, valor);
  }
  return saldo - valor;
}

try {
  sacar(100, 500);
} catch (erro) {
  if (erro instanceof SaldoInsuficienteError) {
    console.log("Erro de negócio:", erro.message, "| saldo:", erro.saldoAtual);
  } else {
    throw erro; // erro inesperado — deixa "subir" em vez de esconder
  }
}
```

Erros customizados permitem **diferenciar** o tipo de problema no `catch` (`instanceof`) e reagir de forma diferente para cada caso — essencial em sistemas maiores (curso de Engenharia de Software (Arquitetura de Software)/16).

## 5. Capturando múltiplos tipos de erro

```js
try {
  // código arriscado
} catch (erro) {
  if (erro instanceof TypeError) {
    console.log("Erro de tipo:", erro.message);
  } else if (erro instanceof RangeError) {
    console.log("Erro de intervalo:", erro.message);
  } else {
    console.log("Erro desconhecido:", erro.message);
    throw erro; // não sabemos tratar, deixa "subir" para quem sabe (ou trava o programa)
  }
}
```

## 6. Debugging com `console`

`console.log` é só a ponta do iceberg:

```js
console.log("valor simples");
console.table([{ nome: "Ana", idade: 25 }, { nome: "Beto", idade: 30 }]); // exibe como tabela
console.error("isso aparece em vermelho no terminal/DevTools");
console.warn("isso aparece como aviso");
console.time("operacao");
// ... código demorado ...
console.timeEnd("operacao"); // imprime quanto tempo levou
```

## 7. A instrução `debugger` e breakpoints

```js
function calcularTotal(itens) {
  let total = 0;
  for (const item of itens) {
    debugger; // pausa a execução aqui se o DevTools/Node inspector estiver aberto
    total += item.preco;
  }
  return total;
}
```

No navegador (F12 → aba Sources) ou no VS Code (usando o debugger integrado), você pode colocar **breakpoints** clicando ao lado do número da linha — a execução para ali, e você consegue **inspecionar o valor de cada variável** naquele instante exato. Isso é muito mais poderoso do que espalhar `console.log` por todo o código, especialmente em bugs difíceis de reproduzir.

### Rodando o debugger do Node pelo terminal

```bash
node --inspect-brk arquivo.js
```
E abrir `chrome://inspect` no navegador para conectar.

## 8. Lendo uma stack trace

Quando um erro não tratado acontece, o Node imprime uma **stack trace** — a sequência de chamadas de função que levou até o erro:

```
TypeError: Cannot read properties of undefined (reading 'nome')
    at exibirUsuario (/caminho/arquivo.js:12:20)
    at Object.<anonymous> (/caminho/arquivo.js:20:1)
```

Leia de cima para baixo: a primeira linha é **onde** o erro aconteceu; as linhas seguintes mostram **quem chamou quem** até chegar ali. É o primeiro lugar a olhar ao investigar um bug.

## 9. Programação defensiva (com moderação)

```js
function exibirUsuario(usuario) {
  if (!usuario) {
    console.log("Nenhum usuário fornecido");
    return;
  }
  console.log(usuario.nome);
}
```

Validar entradas nas **bordas** do sistema (dados vindos de fora: usuário, API, arquivo) é saudável. Validar excessivamente **dentro** do código interno, para toda função, é ruído — se uma função interna recebe dado já validado antes, confiar nisso deixa o código mais legível (retomado no curso de Engenharia de Software (Clean Code e Boas Práticas)).

## Resumo do módulo

- `try/catch/finally` para lidar com erros esperados sem quebrar o programa.
- `throw new Error(...)` para lançar erros de forma explícita.
- Estender `Error` cria tipos de erro customizados, diferenciáveis com `instanceof`.
- `console.table`, `console.time/timeEnd`, `debugger` e breakpoints vão além do `console.log`.
- Ler a stack trace de cima para baixo é o primeiro passo para investigar qualquer erro.
- Valide dados nas bordas do sistema; não exagere na validação interna.
