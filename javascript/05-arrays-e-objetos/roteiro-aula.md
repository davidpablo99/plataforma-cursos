# Roteiro de aula — Módulo 05: Arrays e objetos

**Duração estimada:** 70–90 min (fortemente recomendado dividir em 3 vídeos: "arrays e seus métodos" / "objetos" / "desestruturação, spread e JSON")

## Gancho de abertura (1 min)
"Estas são as duas estruturas de dados que você vai usar em praticamente TODO código JavaScript daqui pra frente. Vale a pena ir com calma."

## Blocos da aula

1. **(6 min)** Arrays básicos — criar, acessar por índice, `push`/`pop`/`unshift`/`shift`, `length`.
2. **(4 min)** `for` manual vs `for...of` — comparar os dois jeitos de percorrer.
3. **(12 min)** `.map()`, `.filter()`, `.reduce()`, `.forEach()` — um de cada vez, sempre mostrando o "jeito manual com for" ao lado do método, para o aluno ver que é a MESMA lógica, só mais concisa. `.reduce()` merece o dobro do tempo dos outros.
4. **(5 min)** `.find()`, `.some()`, `.every()`, `.includes()`, `.sort()` — passar rápido, é mais "vocabulário" do que conceito novo.
5. **(6 min)** Desestruturação de arrays + spread/rest — reconectar com o rest parameters do módulo 04.
6. **(8 min)** Objetos básicos — criar, acessar (ponto vs colchete), adicionar/remover propriedade, métodos com `this` (avisando que `this` será aprofundado no módulo 07).
7. **(4 min)** Percorrer objeto — `for...in`, `Object.keys/values/entries`.
8. **(6 min)** Desestruturação de objetos, inclusive em parâmetro de função.
9. **(6 min)** Spread em objetos e imutabilidade — mostrar o padrão `{ ...original, campo: novoValor }`.
10. **(6 min)** Armadilha de referência — mostrar ao vivo o bug de "copiar" um objeto com `=` e o objeto original mudando junto. Depois mostrar a correção com spread.
11. **(4 min)** JSON — `JSON.stringify`/`JSON.parse`, avisando que isso vai reaparecer no módulo 09 (assincronismo) e no curso Fullstack (Node.js e Backend).

## Atividade prática em aula
Dar uma lista de objetos (ex: array de produtos com nome/preço/categoria) e pedir para o aluno, ao vivo: filtrar por categoria, mapear para pegar só os nomes, e somar o total com reduce — encadeando os três métodos.

## Encerramento
Reforçar que `map`/`filter`/`reduce` vão aparecer o tempo todo dali pra frente — inclusive nos módulos de arquitetura e performance, ao decidir a forma mais eficiente de processar uma lista.

## Pontos de atenção para gravação
- Não pular a armadilha de referência (bloco 10) — é uma das causas mais comuns de bug relatado por quem está aprendendo.
- Ao ensinar `.reduce()`, desenhar a "tabela" de cada iteração (acumulador antes/depois) no quadro — é o método que mais precisa de reforço visual.
