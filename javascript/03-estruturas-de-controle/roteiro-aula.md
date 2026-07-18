# Roteiro de aula — Módulo 03: Estruturas de controle

**Duração estimada:** 45–55 min (pode dividir em "decisões" + "repetições")

## Gancho de abertura (1 min)
"Lembra dos três pilares do módulo 01 — sequência, decisão, repetição? Hoje a gente escreve decisão e repetição de verdade, em JavaScript."

## Blocos da aula

1. **(6 min)** `if/else if/else` — recriar ao vivo o exemplo de aprovado/recuperação/reprovado do módulo 01, agora em código.
2. **(4 min)** Por que sempre usar chaves `{ }`, mesmo em uma linha — mostrar o bug clássico ao vivo (adicionar uma 2ª linha "por engano" fora do if).
3. **(4 min)** Ternário — reescrever um `if/else` simples como ternário, comparando os dois.
4. **(6 min)** `switch` — exemplo do dia da semana, enfatizando o `break` (mostrar o bug de fallthrough removendo o break de propósito).
5. **(7 min)** `for` — anatomia completa (inicialização/condição/incremento), rodar ao vivo variando os 3 parâmetros.
6. **(5 min)** `while` — exemplo do saldo, mostrar um loop infinito de propósito (e como identificá-lo/matá-lo com Ctrl+C) para o aluno reconhecer o erro.
7. **(4 min)** `do...while` — exemplo do menu, comparando com `while` (rodar zero vezes vs pelo menos uma vez).
8. **(4 min)** `break` e `continue` — no mesmo `for`, mostrar os dois comportamentos lado a lado.
9. **(6 min)** Laços aninhados — reconectar com o exemplo da tabuada do módulo 01, agora em código de verdade.

## Atividade prática em aula
Pedir para o aluno reescrever, sem olhar a solução, o exercício "contar pares" do módulo 01 usando `for` de verdade — e depois comparar com a prévia em código que já existia lá.

## Encerramento
Reforçar que a partir daqui o aluno já consegue escrever qualquer algoritmo do módulo 01 em JavaScript de verdade. Avisar que o próximo módulo (funções) vai ensinar a **organizar** e **reaproveitar** esse código, em vez de repetir tudo sempre do zero.

## Pontos de atenção para gravação
- Provocar erros de propósito (esquecer break, loop infinito) — ver o erro acontecendo ao vivo ensina mais do que só mostrar o código certo.
- Reforçar sempre a régua "for quando eu sei quantas vezes, while quando depende de uma condição".
