# Roteiro de aula — Módulo 11: DOM e eventos

**Duração estimada:** 60–75 min (recomendado dividir em "seleção e manipulação" / "eventos e formulários")

## Gancho de abertura (1 min)
"Voltamos para o navegador. Até agora só imprimimos coisa no terminal — hoje a gente faz JavaScript mexer numa página web de verdade, ao vivo."

## Blocos da aula

1. **(3 min)** O que é o DOM — abrir o DevTools, aba Elements, mostrar a árvore de elementos correspondendo ao HTML.
2. **(6 min)** `querySelector`/`querySelectorAll` vs métodos antigos — selecionar elementos ao vivo no console.
3. **(6 min)** `textContent` vs `innerHTML` — mostrar a diferença, e o risco de XSS com innerHTML de conteúdo não confiável.
4. **(6 min)** `style` direto vs `classList` — mostrar por que `classList` é preferível.
5. **(6 min)** Criar/remover elementos dinamicamente — montar uma lista via JS puro.
6. **(8 min)** `addEventListener` — clique, input, reagir ao vivo no navegador.
7. **(5 min)** `preventDefault` num formulário — mostrar o recarregamento padrão acontecendo, depois interceptando.
8. **(8 min)** Event delegation — construir uma lista com itens adicionados dinamicamente, mostrar que um listener no pai continua funcionando para itens novos.
9. **(8 min)** Formulário completo — validação simples ao estilo do módulo 08, exibindo mensagem de erro na tela (não só no console).

## Atividade prática em aula
Construir ao vivo uma pequena lista de tarefas (To-Do list) na tela: input + botão "adicionar", cada item da lista com um botão "remover", usando event delegation para o botão de remover.

## Encerramento
Avisar que essa "To-Do list" construída aqui é a base do primeiro mini-projeto de front-end do curso, e que o curso Fullstack (Projeto Integrador: projeto final) vai integrar isso com o back-end construído no curso Fullstack (Node.js e Backend).

## Pontos de atenção para gravação
- Este módulo PRECISA ser gravado com a tela do navegador visível, mudanças acontecendo ao vivo na página — é o módulo mais visual do curso até aqui.
- Reforçar o risco de segurança do `innerHTML` com dado não confiável — é uma prática que muitos tutoriais ensinam errado.
