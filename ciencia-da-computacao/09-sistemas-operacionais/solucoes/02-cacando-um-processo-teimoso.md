# Solução 02 — Caçando um processo teimoso

```bash
bash -c 'trap "" TERM; while true; do sleep 1; done' &
PID=$!
echo "PID capturado: $PID"

ps aux | grep "[b]ash -c"        # confirma que o processo está rodando

kill "$PID"                       # SIGTERM — pedido educado de encerramento
sleep 1
ps aux | grep "[b]ash -c"        # ainda aparece na lista: o "trap" ignorou o pedido

kill -9 "$PID"                    # SIGKILL — não pode ser interceptado nem ignorado
sleep 1
ps aux | grep "[b]ash -c"        # agora não retorna nada: o processo foi encerrado

# Bônus
ps aux | grep "[b]ash" | wc -l   # conta quantos processos bash restam na sessão
```

## Ponto-chave da aula

`kill` (sem flags) manda `SIGTERM` — um **pedido** que o processo recebe e pode reagir a ele como quiser: fechar arquivos, salvar estado, ou simplesmente ignorar (como fizemos com `trap "" TERM`, que diz ao Bash "ao receber TERM, não faça nada"). `kill -9` manda `SIGKILL`, que o kernel aplica direto sobre o processo, sem passar por nenhum código dele — por isso é o "último recurso": garante o encerramento, mas não dá ao processo chance de limpar nada antes de morrer (arquivos abertos podem ficar em estado inconsistente).
