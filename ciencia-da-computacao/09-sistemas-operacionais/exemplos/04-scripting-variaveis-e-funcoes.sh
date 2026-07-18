#!/bin/bash
# Exemplo 4 — Scripting: variáveis, condicional, laço e função
#
# Conta quantos arquivos de cada extensão existem numa pasta.
# Rode com: bash 04-scripting-variaveis-e-funcoes.sh [pasta]
# Sem argumento, analisa a pasta atual.

PASTA_ALVO="${1:-.}" # usa o 1º argumento ("$1"); se não vier nenhum, usa "." (pasta atual)

contar_extensao() {
  local extensao=$1 # "local" mantém a variável só dentro da função, não vaza pro resto do script
  local total
  total=$(find "$PASTA_ALVO" -maxdepth 1 -type f -name "*.$extensao" | wc -l)
  echo "$total"
}

echo "Analisando pasta: $PASTA_ALVO"

if [ ! -d "$PASTA_ALVO" ]; then # -d testa "é diretório existente?"; "!" nega a condição
  echo "Erro: '$PASTA_ALVO' não é uma pasta válida"
  exit 1 # código de saída diferente de 0 sinaliza erro para quem chamou o script
fi

for extensao in sh js md txt; do
  quantidade=$(contar_extensao "$extensao") # "$( )" captura a saída da função numa variável
  if [ "$quantidade" -gt 0 ]; then
    echo "  .$extensao: $quantidade arquivo(s)"
  fi
done

echo "Script terminou com código de saída: $?"
