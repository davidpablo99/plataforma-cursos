# Exercício 01 — Organizando um projeto por permissões 🟢

## Enunciado

Usando comandos de terminal (não precisa ser um script — pode digitar linha por linha), a partir de uma pasta vazia chamada `meu-projeto/`, faça o seguinte:

1. Crie as subpastas `src/` e `logs/`.
2. Dentro de `src/`, crie um arquivo vazio chamado `deploy.sh`.
3. Dentro de `logs/`, crie um arquivo `app.log` contendo a linha `iniciando aplicação`.
4. Dê permissão de **execução** para o dono em `deploy.sh` (mantendo leitura/escrita que já existem), **sem alterar** a permissão de grupo e de outros.
5. Ajuste `logs/app.log` para que **só o dono** possa ler e escrever nele — grupo e outros não devem ter acesso nenhum.
6. Rode `ls -la` dentro de cada subpasta para conferir visualmente o resultado de cada permissão.

## Dica

Para o passo 4, pense na forma **simbólica** do `chmod` (`chmod u+x ...`) em vez da numérica — ela muda só o que você pede, sem recalcular o resto. Para o passo 5, a forma **numérica** (`chmod ### ...`) é mais direta: pense em qual dígito representa "nenhum acesso" e em qual representa "leitura e escrita".
