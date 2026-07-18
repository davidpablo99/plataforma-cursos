# Exercício 02 — Caçando um processo teimoso 🟡

## Enunciado

1. Rode o comando abaixo para simular um processo que **ignora** pedidos educados de encerramento:

```bash
bash -c 'trap "" TERM; while true; do sleep 1; done' &
```

2. Anote o PID que o shell imprime ao colocar o processo em background (ou descubra com `jobs -l`).
3. Use `ps aux` combinado com `grep` (via pipe) para confirmar que o processo está rodando e conferir o PID.
4. Tente encerrá-lo com `kill <PID>` (sinal padrão, SIGTERM) e, com outro `ps`/`grep`, confirme que ele **continua rodando**.
5. Encerre-o de fato usando o sinal que ele não tem como ignorar.
6. **Bônus:** usando um pipe com `wc -l`, conte quantos processos `bash` estão rodando na sua sessão neste momento.

## Dica

`SIGTERM` (o sinal padrão do `kill`) é um **pedido** — um processo pode interceptá-lo e decidir ignorá-lo (foi o que `trap "" TERM` fez no comando do passo 1). `SIGKILL` (sinal `9`, ou seja `kill -9`) é executado direto pelo kernel, sem passar pelo processo — por isso não pode ser ignorado. Ao filtrar com `grep "bash -c"`, lembre do truque `grep "[b]ash -c"` para o próprio comando `grep` não aparecer na lista de resultados.
