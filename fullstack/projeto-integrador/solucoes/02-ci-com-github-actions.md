# Solução 02 — Adicionando CI ao projeto final

## `.github/workflows/ci.yml` ajustado para o backend do projeto final

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  testar:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: src/backend
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: "npm"
          cache-dependency-path: src/backend/package-lock.json

      - run: npm install
      - run: npm test
```

## Pontos-chave da solução

- `working-directory: src/backend` é necessário porque o `package.json` do projeto não está na raiz do repositório — sem isso, o GitHub Actions tentaria rodar `npm install`/`npm test` na raiz e falharia por não encontrar um `package.json` ali.
- O passo de lint foi removido porque o projeto de referência não configurou ESLint — adicionar isso é uma extensão natural combinando este exercício com o curso de Engenharia de Software (Ferramentas e Workflow) por completo.
- Ao quebrar um teste de propósito (ex: trocar `.toBe(true)` por `.toBe(false)` em `tarefaServico.test.js`) e dar push numa branch, a aba Actions do GitHub deve mostrar o job com um X vermelho — essa é a "rede de segurança" de CI funcionando: ninguém precisa lembrar de rodar os testes manualmente antes de revisar um Pull Request, o GitHub já mostra o resultado.
