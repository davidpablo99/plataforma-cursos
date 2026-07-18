# Módulo 09 — Assincronismo

## Objetivo do módulo

JavaScript é a linguagem que roda no navegador e no servidor lidando com coisas que **demoram**: buscar dados de uma API, ler um arquivo, esperar um timer. Este módulo explica como JS lida com isso sem travar, e as três formas (evolutivas) de escrever código assíncrono: callbacks, Promises e async/await.

## 1. Síncrono x assíncrono

**Síncrono**: cada linha espera a anterior terminar antes de rodar.
```js
console.log("1");
console.log("2");
console.log("3");
// sempre imprime 1, 2, 3, nessa ordem, sem exceção
```

**Assíncrono**: uma operação é "disparada" mas o resultado só chega depois — o resto do código **não espera** por ela.
```js
console.log("1");
setTimeout(() => console.log("2"), 1000); // "agendado" para daqui a 1 segundo
console.log("3");
// imprime: 1, 3, 2  <- "2" chega por último, mesmo escrito no meio!
```

## 2. JavaScript é single-threaded (e por que isso importa)

JS executa **uma coisa por vez** (uma única thread principal). Se JS "travasse" esperando cada operação demorada terminar, a página inteira travaria enquanto uma imagem carrega, por exemplo. A solução: operações demoradas (rede, timers, leitura de arquivo) são **delegadas** para fora da thread principal (pelo navegador ou pelo Node), e o JS continua rodando outras coisas enquanto isso. Quando o resultado fica pronto, ele "volta" para a fila e é executado.

## 3. O Event Loop (visão geral)

O **Event Loop** é o mecanismo que gerencia essa "volta". Peças principais:
- **Call Stack**: onde o código síncrono roda, uma chamada de função de cada vez.
- **Web APIs / APIs do Node**: onde timers, requisições de rede, etc, realmente "esperam" (fora da thread principal).
- **Fila de callbacks (task queue / microtask queue)**: onde o resultado espera para "voltar" para o Call Stack.
- O **Event Loop** fica checando: "a Call Stack está vazia? Se sim, pega o próximo item da fila e coloca para rodar".

```js
console.log("A"); // Call Stack
setTimeout(() => console.log("B"), 0); // vai para a Web API, mesmo com 0ms
console.log("C"); // Call Stack

// Saída: A, C, B
// Mesmo com 0ms de delay, "B" só roda depois que TODO o código síncrono
// (A e C) já rodou e a Call Stack está vazia.
```

Isso explica por que `setTimeout(fn, 0)` não roda "imediatamente" — ele sempre espera a call stack esvaziar primeiro.

## 4. Callbacks

A forma mais antiga de lidar com assincronismo: passar uma função para ser chamada quando o resultado estiver pronto.

```js
function buscarUsuario(id, callback) {
  setTimeout(() => {
    callback({ id, nome: "Ana" }); // simula uma busca demorada
  }, 1000);
}

buscarUsuario(1, (usuario) => {
  console.log(usuario); // roda depois de 1 segundo
});
```

### O problema: "callback hell"

Quando uma operação assíncrona depende do resultado de outra, os callbacks se aninham:

```js
buscarUsuario(1, (usuario) => {
  buscarPedidos(usuario.id, (pedidos) => {
    buscarDetalhesDoPedido(pedidos[0].id, (detalhes) => {
      console.log(detalhes); // código cada vez mais para a direita, difícil de ler
    });
  });
});
```

Esse aninhamento crescente é o motivo pelo qual Promises foram criadas.

## 5. Promises

Uma `Promise` representa um valor que **ainda não existe, mas vai existir** (ou vai falhar) no futuro. Ela tem 3 estados: `pending` (pendente), `fulfilled` (resolvida com sucesso) e `rejected` (rejeitada com erro).

```js
function buscarUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error("ID inválido"));
      } else {
        resolve({ id, nome: "Ana" });
      }
    }, 1000);
  });
}

buscarUsuario(1)
  .then((usuario) => console.log(usuario))
  .catch((erro) => console.log("Erro:", erro.message))
  .finally(() => console.log("Busca finalizada"));
```

- `resolve(valor)`: marca a Promise como bem-sucedida, com esse valor.
- `reject(erro)`: marca a Promise como falha, com esse erro.
- `.then()`: roda quando a Promise resolve.
- `.catch()`: roda quando a Promise rejeita (ou quando qualquer `.then()` anterior lança um erro).
- `.finally()`: roda sempre, resolvida ou rejeitada.

### Encadeando Promises (resolve o callback hell)

```js
buscarUsuario(1)
  .then((usuario) => buscarPedidos(usuario.id))
  .then((pedidos) => buscarDetalhesDoPedido(pedidos[0].id))
  .then((detalhes) => console.log(detalhes))
  .catch((erro) => console.log("Algo falhou na cadeia:", erro.message));
```

Cada `.then()` recebe o resultado do anterior — a cadeia fica "achatada" em vez de aninhada, e **um único `.catch()` no final captura erro de qualquer etapa da cadeia**.

## 6. `async`/`await` — a forma moderna

`async/await` é "açúcar sintático" sobre Promises — deixa código assíncrono com a **cara** de código síncrono, mais fácil de ler:

```js
async function processarPedido(idUsuario) {
  try {
    const usuario = await buscarUsuario(idUsuario);
    const pedidos = await buscarPedidos(usuario.id);
    const detalhes = await buscarDetalhesDoPedido(pedidos[0].id);
    console.log(detalhes);
  } catch (erro) {
    console.log("Algo falhou:", erro.message);
  }
}

processarPedido(1);
```

- Toda função que usa `await` dentro precisa ser declarada com `async`.
- `await` "pausa" a função (sem travar o programa todo) até a Promise resolver, e devolve o valor resolvido diretamente.
- Erros de qualquer `await` na função são capturados pelo `try/catch` normal (módulo 08) — não precisamos mais de `.catch()` encadeado.
- Uma função `async` **sempre** retorna uma Promise, mesmo que você escreva um `return` normal dentro dela.

## 7. Rodando Promises em paralelo

Se as operações não dependem umas das outras, rodá-las em sequência com `await` desperdiça tempo. Use `Promise.all` para rodar em paralelo:

```js
async function buscarTudo() {
  const [usuario, produtos] = await Promise.all([
    buscarUsuario(1),
    buscarProdutos(),
  ]);
  console.log(usuario, produtos);
}
```

`Promise.all([...])` espera **todas** as Promises resolverem (ou rejeita assim que a primeira falhar). Outras variantes úteis:
- `Promise.allSettled([...])`: espera todas terminarem, sucesso ou falha, sem "abortar" no primeiro erro.
- `Promise.race([...])`: resolve/rejeita assim que a **primeira** Promise terminar (usado para timeout, por exemplo).

## 8. `fetch` — buscando dados de uma API real

```js
async function buscarPostagem(id) {
  const resposta = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }
  const dados = await resposta.json(); // o corpo da resposta também é assíncrono!
  return dados;
}

buscarPostagem(1)
  .then((postagem) => console.log(postagem))
  .catch((erro) => console.log("Falha ao buscar:", erro.message));
```

`fetch` é a API padrão do navegador (e do Node moderno) para fazer requisições HTTP — retorna uma Promise que resolve com a resposta, mas o **corpo** da resposta (`.json()`, `.text()`) também é assíncrono, exigindo um segundo `await`.

## Resumo do módulo

- JS é single-threaded; o Event Loop permite lidar com operações demoradas sem travar.
- Callbacks foram a primeira solução, mas geram "callback hell" quando aninhados.
- Promises representam um valor futuro, com `.then()/.catch()/.finally()`, e permitem encadeamento sem aninhamento.
- `async/await` é a forma moderna e mais legível, com tratamento de erro via `try/catch` comum.
- `Promise.all` roda operações independentes em paralelo, em vez de esperar uma de cada vez.
- `fetch` é a ferramenta padrão para consumir APIs — sempre assíncrona, em duas etapas (resposta + corpo).
