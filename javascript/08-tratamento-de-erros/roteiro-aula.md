# Roteiro de aula — Módulo 08: Tratamento de erros e debugging

**Duração estimada:** 50–60 min

## Gancho de abertura (1 min)
"Todo programa real vai encontrar erro em algum momento — a diferença entre um sistema profissional e um script amador é como esse erro é tratado."

## Blocos da aula

1. **(6 min)** `try/catch/finally` — provocar um erro real (`JSON.parse` de texto inválido) e capturar ao vivo.
2. **(5 min)** `throw` — reescrever a função `dividir` lançando erro em vez de retornar `NaN`/`Infinity` silenciosamente.
3. **(4 min)** Tipos de erro nativos — provocar cada um ao vivo (`TypeError`, `ReferenceError`, `RangeError`).
4. **(10 min)** Erros customizados com `extends Error` — construir `SaldoInsuficienteError`, mostrar `instanceof` distinguindo tipos de erro no catch.
5. **(6 min)** `console.table`, `console.time/timeEnd`, `console.error/warn` — mostrar cada um ao vivo no terminal.
6. **(10 min)** `debugger` e breakpoints — abrir o VS Code debugger (ou Chrome DevTools), colocar um breakpoint numa função com loop, inspecionar variáveis passo a passo.
7. **(6 min)** Ler uma stack trace — provocar um erro não tratado de propósito e ler a stack trace junto com a turma, de cima para baixo.
8. **(3 min)** Programação defensiva com moderação — mostrar o exemplo de validar na borda, sem exagerar.

## Atividade prática em aula
Pegar a classe `Produto` do módulo 07 e pedir para o aluno criar uma classe de erro customizada `EstoqueInsuficienteError`, usá-la no método `vender()`, e capturar distinguindo esse erro de outros possíveis erros.

## Encerramento
Avisar que o próximo módulo (assincronismo) tem uma forma própria de tratar erros (`.catch()` em Promises, `try/catch` com `async/await`) que reaproveita tudo que foi visto aqui.

## Pontos de atenção para gravação
- Usar o debugger visual (breakpoints) é o ponto que mais "abre os olhos" de quem só usava `console.log` — vale dar tempo extra aqui.
- Mostrar um erro NÃO tratado quebrando o programa antes de mostrar a versão com try/catch — contraste ajuda a fixar o "porquê".
