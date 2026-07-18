#!/bin/bash
# Solução 03 — Script vigia de processos
#
# Raciocínio: a contagem fica isolada numa função (contar_processos) porque é
# a parte que pode mudar de implementação no futuro (trocar "node" por outro
# nome de processo, por exemplo) sem afetar a lógica de decisão (if/else) que
# vem depois. A função "retorna" o número via "echo" + "$( )" de quem chama,
# que é como Bash simula retorno de valor (o "return" dele só devolve
# códigos de saída de 0 a 255, não serve para números maiores nem strings).

LIMITE="${1:-3}" # usa "$1"; se não vier, usa 3 como padrão

contar_processos() {
  local total
  total=$(ps aux | grep "[n]ode" | wc -l) # "[n]ode" evita que o próprio grep se conte
  echo "$total"
}

QUANTIDADE=$(contar_processos)

if [ "$QUANTIDADE" -gt "$LIMITE" ]; then
  echo "ALERTA: $QUANTIDADE processos node rodando (limite: $LIMITE)"
  exit 1
else
  echo "OK: $QUANTIDADE processos node rodando (limite: $LIMITE)"
  exit 0
fi
