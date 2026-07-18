# Roteiro de aula — Módulo 02: Fundamentos de JavaScript

**Duração estimada:** 40–50 min (pode dividir em "variáveis e tipos" + "operadores")

## Gancho de abertura (1 min)
"Hoje você aprende o vocabulário do JavaScript — as palavras que vamos usar em todos os módulos daqui pra frente."

## Blocos da aula

1. **(6 min)** `let`/`const`/`var` — mostrar ao vivo o erro de reatribuir `const`, explicar por que isso é bom.
2. **(8 min)** Tipos primitivos — passar por cada um no console, usando `typeof`. Destacar a "pegadinha" do `typeof null`.
3. **(4 min)** `undefined` x `null` — exemplo prático (formulário não preenchido = undefined; usuário escolheu "nenhum" = null).
4. **(4 min)** Template strings — comparar concatenação com `+` versus crase, ao vivo.
5. **(6 min)** Operadores aritméticos, incluindo `%` — reforçar que `%` é a base do "par ou ímpar" do módulo 01.
6. **(5 min)** `==` vs `===` — mostrar ao vivo casos estranhos (`0 == ""`, `null == undefined`) e por que evitar `==`.
7. **(5 min)** Operadores lógicos (`&&`, `||`, `!`) com exemplo de "idade + carteira de motorista".
8. **(6 min)** Truthy/falsy — testar vários valores num `if` ao vivo (incluir a pegadinha do `"0"` truthy e `[]` truthy).
9. **(4 min)** Coerção de tipos — `"5" + 3` vs `"5" - 3`, mostrando os dois resultados diferentes.

## Atividade prática em aula
Pedir para o aluno prever a saída de 5 expressões antes de rodar (ex: `"10" - "5"`, `"10" + "5"`, `Boolean("")`, `null == undefined`, `typeof typeof 1`) — depois revelar rodando ao vivo.

## Encerramento
Reforçar que "saber essas regras de cor evita 80% dos bugs de iniciante". Avisar que o próximo módulo (estruturas de controle) usa tudo isso na prática com `if`/`else`/loops de verdade.

## Pontos de atenção para gravação
- Rodar TUDO ao vivo no console/Node — não só mostrar código estático. Ver o resultado aparecendo é o que fixa o aprendizado aqui.
- Não ter pressa nos truthy/falsy e no `==` vs `===` — são os pontos que mais geram bug em código de iniciante.
