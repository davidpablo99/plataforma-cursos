# Roteiro de aula — Módulo 04: Performance e otimização

**Duração estimada:** 65–80 min

## Gancho de abertura (1 min)
"Performance não é sobre escrever código 'esperto' — é sobre medir, achar o gargalo real, e resolver só esse ponto. Hoje juntamos complexidade, DOM e arquitetura numa caixa de ferramentas prática."

## Blocos da aula

1. **(4 min)** A regra de ouro: medir antes de otimizar — `console.time`, um vislumbre da aba Performance do DevTools.
2. **(10 min)** O(n²) escondido — construir `anexarNomeCliente` e a versão otimizada com `Map`, medindo o tempo das duas com listas grandes.
3. **(8 min)** Memoização aplicada — reconectar com o curso de Ciência da Computação (Algoritmos e Complexidade), construir `memoizar` como uma função genérica reutilizável.
4. **(10 min)** Debounce — construir ao vivo com um campo de busca de verdade, mostrar o "antes" (busca a cada tecla, sobrecarregando) e o "depois".
5. **(6 min)** Throttle — construir com um listener de `scroll`, comparando com debounce (quando usar cada um).
6. **(8 min)** Performance no DOM — comparar ao vivo, com `console.time`, inserir 1000 itens um por um vs com `DocumentFragment`.
7. **(5 min)** Lazy loading — import dinâmico e `loading="lazy"` em imagens.
8. **(6 min)** Vazamento de memória com closures — mostrar o padrão de risco e o uso de `AbortController` para limpar listeners.

## Atividade prática em aula
Pedir para o aluno pegar o filtro de lista do módulo 11 (exercício 02) e adicionar debounce nele, comparando a "sensação" de digitação com e sem debounce.

## Encerramento
Avisar que esses princípios (medir, evitar O(n²) escondido, cuidar de memória) valem tanto para front-end quanto para o back-end do curso Fullstack (Node.js e Backend), e que o módulo 06 deste curso (Ferramentas e Workflow) vai mostrar ferramentas de build que também ajudam com performance (minificação, code splitting).

## Pontos de atenção para gravação
- Sempre mostrar o "antes" lento e o "depois" rápido com números reais de tempo — a aula perde força se ficar só na teoria.
- Deixar bem claro que otimização prematura (sem medir) é um risco tão real quanto não otimizar nada — reforçar a régua "meça primeiro".
