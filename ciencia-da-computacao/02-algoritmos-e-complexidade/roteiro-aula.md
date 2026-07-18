# Roteiro de aula — Módulo 02: Algoritmos e complexidade

**Duração estimada:** 65–80 min

## Gancho de abertura (1 min)
"Duas soluções podem parecer iguais com 10 itens e serem completamente diferentes com 1 milhão. Hoje aprendemos a enxergar essa diferença antes que ela vire um problema em produção."

## Blocos da aula

1. **(6 min)** Por que "funciona" não basta — motivar com um exemplo de laço aninhado que fica visivelmente lento ao aumentar o "n" (rodar com `console.time`, módulo 08, comparando 100 vs 10.000 itens).
2. **(8 min)** Notação Big O — passar pela tabela, com um exemplo de código para cada complexidade.
3. **(8 min)** Busca linear x busca binária — construir as duas, comparar contando quantas comparações cada uma faz para achar o mesmo valor num array grande.
4. **(8 min)** Bubble Sort — construir ao vivo, desenhar no quadro as trocas acontecendo passo a passo para um array pequeno (ex: [5,2,8,1]).
5. **(4 min)** Comparar Bubble Sort com `.sort()` nativo rodando os dois num array grande, medindo tempo.
6. **(10 min)** Memoização — reconectar com o Fibonacci recursivo do módulo 04, mostrar ao vivo o travamento com `fibonacci(40)` sem memo, depois a versão com `Map` como cache.
7. **(5 min)** Dividir para conquistar — reconectar com o exercício do "maior de três" do módulo 01.

## Atividade prática em aula
Pedir para o aluno pegar a função `temDuplicados` (O(n²)) do `teoria.md` e reescrevê-la usando `Set` (módulo 01 deste curso (Estruturas de Dados Avançadas)) para chegar em O(n) — comparando o tempo de execução das duas versões com um array grande gerado aleatoriamente.

## Encerramento
Avisar que essa forma de pensar (medir antes de otimizar, reconhecer padrões O(n²) escondidos) é exatamente o que o curso de Engenharia de Software (Performance e Otimização) vai aplicar em cenários reais de aplicações web.

## Pontos de atenção para gravação
- Rodar comparações de tempo REAIS ao vivo (`console.time`/`console.timeEnd`) em vez de só falar sobre complexidade em abstrato — números concretos convencem mais.
- Deixar claro que implementar Bubble Sort é didático, não recomendado em produção — reforçar "use `.sort()` nativo" para não criar o hábito errado.
