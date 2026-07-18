# Exercício 01 — API de tarefas (To-Do) 🟡

## Enunciado

Crie uma API Express com as rotas:
- `GET /tarefas` — lista todas as tarefas.
- `POST /tarefas` — cria uma tarefa nova (`{ titulo: string }`), com `concluida: false` por padrão. Retorne status `201`.
- `PATCH /tarefas/:id/concluir` — marca a tarefa como concluída (`concluida: true`). Retorne `404` se o id não existir.

Guarde as tarefas num array em memória, com um `id` numérico incremental (igual ao exemplo 2 desta pasta).

## Casos para testar (com curl ou Postman)

```bash
curl -X POST http://localhost:3000/tarefas -H "Content-Type: application/json" -d '{"titulo":"Estudar Node"}'
curl http://localhost:3000/tarefas
curl -X PATCH http://localhost:3000/tarefas/1/concluir
```
