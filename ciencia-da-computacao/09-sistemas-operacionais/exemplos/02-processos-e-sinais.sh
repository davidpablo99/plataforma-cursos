#!/bin/bash
# Exemplo 2 — Processos, background e sinais
#
# Rode com: bash 02-processos-e-sinais.sh

echo "== PID do próprio script =="
echo "Este script está rodando com PID $$" # "$$" = PID do processo atual

echo
echo "== Disparando uma tarefa em background =="
sleep 20 &
PID_TAREFA=$! # "$!" = PID do último processo colocado em background (o "sleep 20 &" acima)
echo "tarefa 'sleep 20' rodando em background com PID $PID_TAREFA"

echo
echo "== Consultando esse processo especificamente =="
ps -p "$PID_TAREFA" # -p filtra "ps" para mostrar só esse PID

echo
echo "== Procurando por 'sleep' entre todos os processos do sistema =="
ps aux | grep "[s]leep" # o "[s]" é um truque: evita que o próprio comando grep apareça na lista

echo
echo "== Encerrando a tarefa antes dela terminar sozinha =="
kill "$PID_TAREFA" # sinal SIGTERM — pede educadamente para o processo terminar
sleep 1

if kill -0 "$PID_TAREFA" 2>/dev/null; then
  # "kill -0" não mata ninguém, só testa se o PID ainda existe (sem imprimir nada em caso de sucesso)
  echo "processo ainda de pé, forçando encerramento com SIGKILL"
  kill -9 "$PID_TAREFA"
else
  echo "processo $PID_TAREFA encerrado com sucesso"
fi
