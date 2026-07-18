#!/bin/bash
# Exemplo 1 — Navegação, arquivos e permissões
#
# Roda numa pasta de testes (não mexe em nada fora dela) para ser seguro
# de executar ao vivo em aula. Rode com: bash 01-navegacao-e-permissoes.sh

set -e # para o script na primeira vez que um comando falhar (bom hábito em scripts reais)

echo "== Onde estamos =="
pwd # mostra a pasta atual antes de começar a mexer em qualquer coisa

echo
echo "== Criando uma sandbox de testes =="
mkdir -p sandbox-exemplo-01 # -p não reclama se a pasta já existir
cd sandbox-exemplo-01
pwd

echo
echo "== Criando arquivos =="
touch relatorio.txt
mkdir dados
echo "conteudo de exemplo" > dados/entrada.txt # ">" cria/sobrescreve o arquivo com esse texto
ls -la # -l = detalhado, -a = mostra ocultos (nenhum aqui, mas é o hábito certo)

echo
echo "== Copiando e movendo =="
cp dados/entrada.txt dados/copia.txt
mv relatorio.txt relatorio-final.txt
ls -la dados

echo
echo "== Permissões =="
ls -l relatorio-final.txt # repare no "-rw-r--r--" (ou similar) — sem "x", não é executável
chmod +x relatorio-final.txt
ls -l relatorio-final.txt # agora aparece o "x" nas três posições (dono/grupo/outros)
chmod 644 relatorio-final.txt # volta ao padrão: dono lê/escreve (6), grupo e outros só leem (4)
ls -l relatorio-final.txt

echo
echo "== Limpando a sandbox =="
cd ..
rm -r sandbox-exemplo-01 # remove a pasta de teste inteira — só porque foi ESTA MESMA pasta que criamos acima
echo "sandbox removida, nada fora dela foi tocado"
