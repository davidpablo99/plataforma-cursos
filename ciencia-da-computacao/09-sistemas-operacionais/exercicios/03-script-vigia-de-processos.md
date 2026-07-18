# Exercício 03 — Script vigia de processos 🔴

## Enunciado

Escreva um script `vigia.sh` que monitora quantos processos `node` estão rodando no sistema:

1. Recebe um **limite** de processos `node` como `$1` — se nenhum argumento for passado, usa `3` como padrão.
2. Numa **função separada** chamada `contar_processos`, encapsule a lógica de contar quantos processos com `node` no nome estão rodando (use `ps aux` + `grep` + `wc -l`, tomando cuidado para o próprio `grep` não entrar na contagem — ver dica do exercício 02).
3. Se a quantidade retornada por `contar_processos` for **maior** que o limite, imprime uma mensagem de alerta (ex: `"ALERTA: 5 processos node rodando (limite: 3)"`) e finaliza o script com código de saída `1`.
4. Caso contrário, imprime uma mensagem de status ok (ex: `"OK: 2 processos node rodando (limite: 3)"`) e finaliza com código de saída `0`.

Para testar: dispare alguns processos de fundo com `node -e "setTimeout(() => {}, 30000)" &` (ou, se não tiver Node à mão, substitua por `sleep 30 &` e ajuste o `grep` do script para `sleep` só durante o teste) e rode `./vigia.sh 2` para ver o alerta disparar. Depois confira o código de saída com `echo $?`.

## Dica

Uma função em Bash não tem "tipo de retorno" como em outras linguagens — a forma comum de "retornar um valor" (não um código de saída) é dar `echo` do resultado dentro da função e capturar com `$( )` em quem chamou, exatamente como no `contar_extensao` do `exemplos/04-scripting-variaveis-e-funcoes.sh`.
