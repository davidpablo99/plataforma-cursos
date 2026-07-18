# Exercício 02 — Adicionando CI ao projeto final 🔴

## Enunciado

1. Inicialize um repositório Git na pasta `src/backend` (ou no projeto inteiro), com um `.gitignore` adequado (curso de Engenharia de Software (Ferramentas e Workflow)).
2. Publique o repositório no GitHub.
3. Copie o exemplo de workflow do curso de Engenharia de Software, módulo 06 (Ferramentas e Workflow) — arquivo `engenharia-de-software/06-ferramentas-e-workflow/exemplos/03-github-actions/ci.yml` (caminho a partir da raiz da plataforma) — para `.github/workflows/ci.yml`, ajustando o passo de lint (remova-o se você não configurou ESLint neste projeto, ou adicione ESLint antes).
4. Faça um `push` e confirme, na aba "Actions" do GitHub, que os testes (`tarefaServico.test.js`) rodam automaticamente.
5. Quebre um teste de propósito (ex: mude uma asserção para um valor errado), dê push numa branch separada, e observe o CI **falhar** — depois corrija e confirme que passa de novo.

## Objetivo

Vivenciar o ciclo completo de integração contínua: o mesmo processo usado por equipes profissionais para garantir que código quebrado nunca seja integrado sem ser notado.
