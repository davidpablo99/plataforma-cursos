# Roteiro de aula — Módulo 05: Clean code e boas práticas

**Duração estimada:** 60–70 min

## Gancho de abertura (1 min)
"Código é lido muito mais vezes do que é escrito. Hoje juntamos, num só lugar, tudo que já vínhamos comentando de passagem sobre legibilidade nos módulos anteriores."

## Blocos da aula

1. **(6 min)** Nomenclatura — reescrever a função `calc` ao vivo, comentando por que cada nome novo é melhor.
2. **(10 min)** Funções pequenas e nível de abstração — refatorar `processarPedido`, mostrando a "leitura de cima a baixo como uma história".
3. **(8 min)** DRY com moderação — mostrar o exemplo de abstração válida, depois discutir o risco de abstrair cedo demais (regra dos 3).
4. **(6 min)** Comentários — comparar comentário ruim (repete o código) com comentário bom (explica o porquê).
5. **(6 min)** Efeitos colaterais inesperados — mostrar `sort()` mutando o array original ao vivo, e a correção com spread.
6. **(6 min)** Guard clauses — refatorar a função aninhada ao vivo.
7. **(8 min)** Code smells — passar pela lista, com um exemplo curto de cada.
8. **(4 min)** Consistência de estilo — introduzir a ideia (aprofundada no módulo 06 deste curso (Ferramentas e Workflow) com ESLint/Prettier).

## Atividade prática em aula
Pedir para o aluno pegar uma das próprias soluções de exercícios anteriores (de qualquer módulo) e refatorá-la aplicando pelo menos 2 princípios deste módulo (ex: melhorar nomes + extrair uma função).

## Encerramento
Avisar que o módulo 06 deste curso (Ferramentas e Workflow) vai automatizar parte dessas regras (formatação, alguns code smells) com ferramentas, e que o curso Fullstack (Projeto Integrador: projeto final) vai avaliar o código também pela legibilidade, não só pelo funcionamento.

## Pontos de atenção para gravação
- Usar SEMPRE o "antes e depois" lado a lado — a comparação visual é o que realmente ensina clean code, mais do que a regra isolada.
- Deixar claro que essas são heurísticas (guias de julgamento), não leis absolutas — contexto importa mais que a regra em si.
