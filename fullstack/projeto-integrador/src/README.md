# Gerenciador de Tarefas — Implementação de referência

Implementação completa do projeto final descrito em `../teoria.md`. Use como gabarito ou como roteiro de "construção ao vivo" durante a gravação (ver `../roteiro-aula.md`).

## Rodando o backend

```bash
cd backend
npm install
npm start
# Servidor em http://localhost:3000
```

Rodando os testes da camada de serviço:
```bash
cd backend
npm test
```

## Rodando o front-end

O front-end é HTML/CSS/JS puro, sem build — basta abrir `frontend/index.html` com a extensão **Live Server** do VS Code (curso de JavaScript, módulo 00), com o backend já rodando em outra aba do terminal.

## Estrutura

```
backend/
├── app.js                       # composition root (monta as camadas + Express)
└── tarefas/
    ├── tarefaRepositorio.js     # persistência em tarefas.json
    ├── tarefaServico.js         # regras de negócio
    ├── tarefaController.js      # tradução HTTP <-> serviço
    ├── erros.js                 # erros customizados + validação
    └── tarefaServico.test.js    # testes unitários (com mocks do repositório)
frontend/
├── index.html
├── style.css
└── script.js                    # consome a API via fetch
```

## Onde cada curso/módulo da plataforma aparece aqui

**Curso JavaScript:**
- **Módulos 01-06**: variáveis, funções, arrays/objetos, strings — usados em toda a base do código.
- **Módulos 07-08**: classes de erro customizadas (`erros.js`), tratamento com try/catch.
- **Módulo 09**: `async/await`, `fetch` no front-end e no backend.
- **Módulo 10**: ES Modules (`import`/`export`) organizando os arquivos.
- **Módulo 11**: manipulação do DOM, `addEventListener`, event delegation no `script.js`.

**Curso Ciência da Computação:**
- **Estruturas de Dados Avançadas**: nenhuma estrutura avançada obrigatória aqui, mas poderia ser estendido com `Map` para índice por categoria.

**Curso Engenharia de Software:**
- **Padrões de Projeto / Arquitetura de Software**: arquitetura em camadas com injeção de dependência (repositório → serviço → controller).
- **Testes Automatizados**: testes unitários da camada de serviço com `jest.fn()`.
- **Performance e Otimização**: debounce na busca, `DocumentFragment` na renderização da lista.
- **Clean Code e Boas Práticas**: nomes claros, funções pequenas, guard clauses nos controllers.
- **Ferramentas e Workflow**: recomenda-se inicializar Git nesta pasta e versionar a evolução do projeto.

**Curso Fullstack:**
- **Backend (Node.js e APIs REST)**: Express, rotas, códigos de status HTTP, persistência em arquivo.
