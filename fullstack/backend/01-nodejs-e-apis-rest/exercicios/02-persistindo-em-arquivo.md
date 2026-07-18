# Exercício 02 — Persistindo dados em arquivo JSON 🔴

## Enunciado

Modifique a API de tarefas do exercício 01 para que, em vez de guardar as tarefas só em memória (perdendo tudo ao reiniciar o servidor), elas sejam salvas num arquivo `tarefas.json` usando o módulo `fs/promises` (teoria.md, seção 2):

1. Ao iniciar o servidor, leia `tarefas.json` (se existir) para carregar as tarefas já salvas.
2. Toda vez que uma tarefa for criada ou concluída, reescreva o arquivo inteiro com o estado atualizado (`JSON.stringify`, módulo 05).

## Dica

Use `fs.readFile` dentro de um `try/catch` (módulo 08) — se o arquivo ainda não existir na primeira execução, a leitura vai falhar, e nesse caso você deve começar com uma lista vazia em vez de deixar o servidor quebrar. Isso conecta diretamente com a camada de repositório do curso de Engenharia de Software (Arquitetura de Software)/exemplo 3 desta pasta — pense no arquivo JSON como uma implementação alternativa de `ProdutoRepositorio` (aqui, `TarefaRepositorio`).
