# Módulo 06 — Ferramentas e workflow

## Objetivo do módulo

Escrever código é uma parte do trabalho — versionar, colaborar em equipe, manter padrão de qualidade automaticamente e publicar são as outras partes. Este módulo cobre o ferramental que envolve o código no dia a dia profissional: Git/GitHub, linters, formatadores, bundlers e integração contínua básica.

## 1. Git — controle de versão

Git registra o histórico de mudanças do código ao longo do tempo, permitindo voltar a qualquer ponto anterior e trabalhar em paralelo sem sobrescrever o trabalho de outras pessoas.

```bash
git init                          # inicia um repositório novo
git status                        # mostra o que mudou desde o último commit
git add arquivo.js                # marca um arquivo para ser incluído no próximo commit
git add .                         # marca TODOS os arquivos modificados (use com cuidado)
git commit -m "Adiciona validação de email"  # grava um "ponto de salvamento" com uma mensagem
git log                           # histórico de commits
```

### Branches (ramificações)

```bash
git branch minha-feature          # cria uma nova ramificação
git checkout minha-feature        # muda para ela
git checkout -b outra-feature     # cria e já muda, em um comando só
git merge minha-feature           # traz as mudanças de "minha-feature" para o branch atual
```

Cada branch é uma "linha do tempo" independente — permite desenvolver uma funcionalidade nova sem afetar o código já estável (geralmente na branch `main`), até estar pronta para ser integrada (merge).

### Trabalhando com GitHub (remoto)

```bash
git remote add origin https://github.com/usuario/repositorio.git
git push -u origin main           # envia os commits locais para o GitHub
git pull                          # traz mudanças do GitHub para a máquina local
git clone https://github.com/usuario/repositorio.git  # baixa um repositório inteiro
```

### Pull Requests (PRs)

Um Pull Request é uma proposta de trazer as mudanças de um branch para outro (geralmente para `main`), permitindo que outras pessoas **revisem o código antes de integrá-lo** — a base do trabalho colaborativo em equipe e do processo de code review.

### `.gitignore`

```
node_modules/
.env
dist/
*.log
```

Lista arquivos/pastas que o Git deve **ignorar** — nunca versione `node_modules` (módulo 10) nem arquivos com segredos (`.env` com senhas/chaves de API).

## 2. ESLint — encontrando problemas automaticamente

```bash
npm install --save-dev eslint
npx eslint --init
```

ESLint analisa o código em busca de erros prováveis e más práticas (variável não usada, comparação com `==` em vez de `===`, código inalcançável) **antes** de rodar — muitos desses problemas são exatamente os alertados no curso de JavaScript (módulo 02) e no módulo 05 deste curso (Clean Code e Boas Práticas).

```json
// .eslintrc.json (exemplo simplificado)
{
  "rules": {
    "eqeqeq": "error",           // força === em vez de ==
    "no-unused-vars": "warn",    // avisa sobre variáveis declaradas e nunca usadas
    "no-var": "error"            // proíbe var (módulo 02)
  }
}
```

## 3. Prettier — formatação automática

```bash
npm install --save-dev prettier
npx prettier --write .
```

Prettier reformata o código (indentação, aspas, ponto e vírgula) de forma consistente e automática, encerrando debates de estilo dentro de um time — todo mundo formata igual, sempre, sem esforço manual (reconecta com a "consistência de estilo" do módulo 05 deste curso (Clean Code e Boas Práticas)).

## 4. Bundlers — empacotando o código para produção

Um **bundler** (empacotador) junta vários arquivos JS/CSS do projeto em poucos arquivos otimizados para o navegador carregar — resolvendo problemas como:
- **Minificação**: remove espaços/comentários, encurta nomes de variável, reduzindo o tamanho do arquivo.
- **Code splitting**: divide o código em pedaços carregados sob demanda (conecta com lazy loading, módulo 04 deste curso (Performance e Otimização)).
- **Transpilação**: converte código JS moderno para uma versão compatível com navegadores mais antigos (frequentemente via Babel, por trás do bundler).

```bash
npm create vite@latest meu-projeto
cd meu-projeto
npm install
npm run dev     # servidor de desenvolvimento, com recarregamento automático
npm run build   # gera a versão otimizada para produção, numa pasta dist/
```

**Vite** é um dos bundlers mais populares atualmente (mais rápido que ferramentas mais antigas como Webpack para a maioria dos casos de uso), usado tanto para projetos JS puro quanto com frameworks (React, Vue).

## 5. Integração Contínua (CI) — visão geral

CI (Continuous Integration) é automatizar a verificação do código a cada mudança enviada ao repositório — rodando testes (módulo 03 deste curso (Testes Automatizados)), linter, e build automaticamente, antes de permitir integrar o código.

```yaml
# .github/workflows/ci.yml (GitHub Actions)
name: CI

on: [push, pull_request]

jobs:
  testar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm test
      - run: npx eslint .
```

Esse arquivo, colocado num repositório GitHub, faz o GitHub rodar automaticamente os testes e o linter a cada `push`/Pull Request — se algo falhar, fica visível para o time **antes** de qualquer coisa ser integrada ao código principal.

## 6. Scripts npm como "cola" entre as ferramentas

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "jest",
    "lint": "eslint .",
    "format": "prettier --write ."
  }
}
```

Padronizar esses nomes de script (`dev`, `build`, `test`, `lint`) é uma convenção comum entre projetos JS — permite que qualquer pessoa (ou pipeline de CI) rode `npm run <o que for>` sem precisar aprender comandos específicos de cada projeto.

## Resumo do módulo

- Git registra histórico e permite trabalho paralelo via branches; GitHub adiciona colaboração via Pull Requests.
- `.gitignore` mantém `node_modules` e segredos fora do repositório.
- ESLint encontra problemas no código automaticamente; Prettier formata de forma consistente.
- Bundlers (Vite) empacotam, minificam e otimizam o código para produção.
- CI (GitHub Actions) roda testes e lint automaticamente a cada mudança, antes de integrar código.
- Scripts npm padronizados (`dev`, `build`, `test`, `lint`) uniformizam como qualquer projeto é operado.
