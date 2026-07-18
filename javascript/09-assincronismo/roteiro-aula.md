# Roteiro de aula — Módulo 09: Assincronismo

**Duração estimada:** 80–100 min (fortemente recomendado dividir em 3 vídeos: "event loop e callbacks" / "Promises" / "async-await e fetch")

## Gancho de abertura (1 min)
"Esse é o módulo que separa quem só sabe sintaxe de quem entende como JavaScript realmente funciona por dentro. Vamos com calma."

## Blocos da aula

1. **(5 min)** Síncrono x assíncrono — o exemplo do `setTimeout` no meio de dois `console.log`, pedindo para o aluno prever a ordem antes de rodar.
2. **(8 min)** Por que JS é single-threaded e como isso se resolve — desenhar no quadro: Call Stack, Web APIs, fila de callbacks, Event Loop.
3. **(6 min)** `setTimeout(fn, 0)` não roda "na hora" — provar isso ao vivo, reforçando o papel do Event Loop.
4. **(8 min)** Callbacks — construir `buscarUsuario` com callback, depois aninhar 2-3 callbacks para mostrar o "callback hell" na prática (não só descrever).
5. **(12 min)** Promises — construir a mesma função como Promise, mostrar `.then/.catch/.finally`, depois encadear para "desaninhar" o exemplo anterior.
6. **(6 min)** `Promise.all` vs sequência de `await` — comparar tempo total rodando as duas versões.
7. **(12 min)** `async/await` — reescrever a cadeia de `.then()` como função `async`, comparando lado a lado a legibilidade.
8. **(8 min)** `fetch` com uma API pública real — buscar um dado de verdade (ex: jsonplaceholder.typicode.com), tratando erro de rede e erro de status HTTP.

## Atividade prática em aula
Pedir para o aluno reescrever a função `buscarPostagem` para buscar 3 postagens diferentes **em paralelo** usando `Promise.all`, medindo o tempo total com `console.time`/`console.timeEnd` (módulo 08) e comparando com a versão sequencial.

## Encerramento
Avisar que o próximo módulo (módulos e npm) vai mostrar como organizar código assíncrono em arquivos separados, e que Node.js, no curso Fullstack (Node.js e Backend), usa assincronismo o tempo todo para lidar com múltiplas requisições de uma vez.

## Pontos de atenção para gravação
- O Event Loop é o conceito mais abstrato do curso até aqui — vale desenhar visualmente (quadro/slide) mais de uma vez, com exemplos diferentes.
- Mostrar o "callback hell" de verdade (código real, aninhado, difícil de ler) antes da versão com Promise — o contraste é o que convence.
