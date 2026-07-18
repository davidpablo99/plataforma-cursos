# Projeto final integrador

## Objetivo do módulo

Fechar a trilha com um projeto que integra, de ponta a ponta, o que foi construído em quatro cursos da plataforma: lógica e JavaScript (curso **JavaScript**, módulos 01-11, incluindo DOM), estruturas de dados e algoritmos (curso **Ciência da Computação**), padrões de projeto, arquitetura, testes, performance, clean code e workflow com Git (curso **Engenharia de Software**), e o back-end com Node/Express deste próprio curso **Fullstack**.

## O projeto: "Gerenciador de Tarefas" (Task Manager) full-stack

Uma aplicação de lista de tarefas com back-end em Node/Express e front-end em JavaScript puro (sem framework), permitindo: criar, listar, concluir, filtrar e remover tarefas, com prioridade e categoria.

### Requisitos funcionais

1. Criar uma tarefa (`titulo`, `categoria`, `prioridade`: "baixa"/"media"/"alta").
2. Listar todas as tarefas.
3. Marcar uma tarefa como concluída.
4. Remover uma tarefa.
5. Filtrar tarefas por categoria e por status (concluída/pendente) — no front-end, sem recarregar a página.
6. Buscar tarefas por texto no título, com debounce (curso de Engenharia de Software (Performance e Otimização)).
7. Persistir os dados em arquivo JSON no servidor (módulo "Node.js e Backend" deste curso), sobrevivendo a reinícios.

### Requisitos não funcionais (o que faz esse ser um projeto "de curso completo", não só um CRUD)

- **Arquitetura em camadas** (curso de Engenharia de Software (Arquitetura de Software)): repositório (persistência) → serviço (regras de negócio) → controller (HTTP), com injeção de dependência.
- **Tratamento de erros** consistente (módulo 08): erros de validação retornam `400`, recursos não encontrados retornam `404`, com classes de erro customizadas na camada de serviço.
- **Testes automatizados** (curso de Engenharia de Software (Testes Automatizados)): pelo menos a camada de serviço deve ter testes unitários com mocks do repositório.
- **Clean code** (curso de Engenharia de Software (Clean Code e Boas Práticas)): nomes claros, funções pequenas, sem duplicação desnecessária.
- **Performance no front-end** (curso de Engenharia de Software (Performance e Otimização)): busca com debounce, inserção de itens na lista via `DocumentFragment` quando a lista for grande.
- **Git** (curso de Engenharia de Software (Ferramentas e Workflow)): histórico de commits organizado, idealmente com ao menos uma branch de feature mesclada via Pull Request (mesmo que só localmente, sem GitHub).

## Arquitetura do projeto

```
fullstack/projeto-integrador/
├── teoria.md                # este arquivo
├── roteiro-aula.md           # plano de gravação em várias sessões
├── exercicios/                # desafios de extensão do projeto
├── solucoes/                  # orientação para os desafios de extensão
└── src/
    ├── backend/
    │   ├── package.json
    │   ├── app.js                    # composition root: monta as camadas e o Express
    │   ├── tarefas/
    │   │   ├── tarefaRepositorio.js  # persistência em arquivo JSON
    │   │   ├── tarefaServico.js      # regras de negócio + erros customizados
    │   │   └── tarefaController.js   # tradução HTTP <-> serviço
    │   └── tarefas.test.js           # testes unitários da camada de serviço (com mocks)
    └── frontend/
        ├── index.html
        ├── style.css
        └── script.js          # consome a API via fetch, com debounce e DocumentFragment
```

Essa estrutura reaproveita diretamente o exemplo `03-crud-em-camadas` de `fullstack/backend/01-nodejs-e-apis-rest/`, e o exemplo de mocks de `engenharia-de-software/03-testes-automatizados/` — o projeto final não introduz conceitos novos, ele **integra** o que já foi aprendido nos outros cursos da plataforma.

## Critérios de avaliação sugeridos (para quem for corrigir/se autoavaliar)

| Critério | O que observar |
|---|---|
| Funcionalidade | Todos os requisitos funcionais (seção acima) funcionam de ponta a ponta |
| Arquitetura | Camadas separadas, sem a camada de serviço conhecer detalhes HTTP nem de arquivo |
| Tratamento de erros | Erros de negócio viram respostas HTTP com status corretos, sem vazar stack trace ao cliente |
| Testes | Ao menos a camada de serviço testada, incluindo o caminho de erro |
| Legibilidade | Nomes claros, funções pequenas, sem código morto/comentado |
| Performance | Debounce na busca, inserção em lote no DOM |
| Uso de Git | Histórico de commits com mensagens claras, mostrando a evolução do projeto |

## Como usar a implementação de referência (`src/`)

A pasta `src/` contém uma implementação de referência **completa e funcional** do projeto, já seguindo todos os critérios acima — use-a como (a) uma gravação de "como construir do zero, ao vivo", explicando cada camada enquanto é construída, ou (b) uma resposta de gabarito para os alunos compararem com a própria implementação.

## Ideias de extensão (além do escopo mínimo)

- Autenticação simples (usuário/senha, sem OAuth) protegendo as rotas de escrita.
- Ordenação por prioridade usando o padrão Strategy (curso de Engenharia de Software (Padrões de Projeto)).
- Migrar a persistência de arquivo JSON para um banco de dados real (SQLite, PostgreSQL) — sem mudar a camada de serviço, só o repositório (prova prática da inversão de dependência do curso de Engenharia de Software (Arquitetura de Software)).
- Adicionar CI (curso de Engenharia de Software (Ferramentas e Workflow)) rodando os testes a cada push.
