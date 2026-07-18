# Roteiro de aula — Módulo 06: Strings, números e datas

**Duração estimada:** 45–55 min

## Gancho de abertura (1 min)
"Texto, número e data são os três tipos de dado que mais aparecem em formulário, relatório e tela de sistema. Hoje fechamos o kit de ferramentas do dia a dia."

## Blocos da aula

1. **(10 min)** Métodos de string — passar por `trim`, `toUpperCase/toLowerCase`, `includes`, `indexOf`, `split`, `replace/replaceAll`, `slice`, `padStart/padEnd`, sempre rodando ao vivo.
2. **(8 min)** Números — `toFixed`, `parseInt/parseFloat`, `Number.isInteger`, `Number.isNaN`.
3. **(8 min)** Objeto `Math` — `round/floor/ceil`, `max/min`, `random`, construir ao vivo a função de "dado de 6 faces" com `numeroAleatorioEntre`.
4. **(5 min)** Ponto flutuante — mostrar `0.1 + 0.2` ao vivo, explicar que não é bug, é padrão universal (IEEE 754), mostrar o contorno com `toFixed`.
5. **(10 min)** Objeto `Date` — criar datas, `getFullYear/getMonth/getDate/getDay`, reforçar bastante a pegadinha do mês começando em 0.
6. **(5 min)** Formatando com `toLocaleDateString` e calculando diferença entre datas (subtração vira milissegundos).

## Atividade prática em aula
Pedir para o aluno escrever uma função `formatarNomeCompleto(nome)` que recebe um nome desalinhado (`"  ana PAULA  "`) e devolve `"Ana Paula"` (trim + capitalize em cada palavra) — usando só os métodos de string vistos na aula.

## Encerramento
Avisar que o próximo módulo (POO) vai usar tudo isso dentro de classes — strings, números e datas viram propriedades de objetos do mundo real (usuário, pedido, produto).

## Pontos de atenção para gravação
- A pegadinha do mês em `Date` merece repetição — é um erro comum mesmo entre programadores experientes.
- Mostrar `0.1 + 0.2` ao vivo costuma gerar surpresa genuína no aluno — bom gancho de engajamento.
