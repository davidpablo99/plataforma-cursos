#!/bin/bash
# Exemplo 3 — Redirecionamento (>, >>, 2>) e pipes (|)
#
# Rode com: bash 03-pipes-e-redirecionamento.sh

set -e

mkdir -p sandbox-exemplo-03
cd sandbox-exemplo-03

echo "== Redirecionando saída para um arquivo (>) =="
echo "linha 1" > log.txt # ">" cria o arquivo do zero (ou sobrescreve se já existir)
cat log.txt

echo
echo "== Anexando ao final do arquivo (>>) =="
echo "linha 2" >> log.txt # ">>" acrescenta, sem apagar o que já estava lá
echo "linha 3" >> log.txt
cat log.txt

echo
echo "== Separando stdout (1>) de stderr (2>) =="
ls log.txt arquivo-que-nao-existe.txt 1> saida.txt 2> erros.txt || true
echo "--- saida.txt (stdout) ---"
cat saida.txt
echo "--- erros.txt (stderr) ---"
cat erros.txt

echo
echo "== Pipes: encadeando comandos =="
ps aux | grep "[b]ash" | wc -l # conta quantos processos bash estão rodando neste exato momento

echo
echo "== Limpando a sandbox =="
cd ..
rm -r sandbox-exemplo-03
