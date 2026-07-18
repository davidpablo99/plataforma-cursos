# Roteiro de aula — Projeto final integrador

**Duração estimada:** 4-6 vídeos de 40-60 min cada (o "grand finale" do curso)

## Gancho de abertura (2 min, no primeiro vídeo da série)
"Chegamos ao projeto que junta tudo: da lógica de programação do módulo 1 até arquitetura, testes e performance dos últimos módulos. Vamos construir do zero, em camadas, com Git desde o primeiro commit."

## Sessão 1 — Planejamento e backend: repositório e serviço (50 min)
1. Revisar os requisitos (teoria.md) e desenhar a arquitetura no quadro.
2. `git init`, primeiro commit com a estrutura de pastas vazia.
3. Construir `tarefaRepositorio.js` (persistência em arquivo JSON, reaproveitando o padrão do módulo "Node.js e Backend" deste curso).
4. Construir `tarefaServico.js` com validações e erros customizados (módulo 08 + 15).
5. Commit: "Adiciona camada de repositório e serviço de tarefas".

## Sessão 2 — Backend: controller, rotas e Express (50 min)
1. Construir `tarefaController.js`.
2. Montar `app.js` (composition root), registrar rotas.
3. Testar todas as rotas com curl/Postman ao vivo.
4. Commit: "Adiciona API REST de tarefas".

## Sessão 3 — Testes automatizados (45 min)
1. Configurar Jest no backend.
2. Escrever testes da camada de serviço com mocks do repositório (reaproveitando curso de Engenharia de Software (Testes Automatizados)), cobrindo os caminhos de sucesso E de erro.
3. Commit: "Adiciona testes da camada de serviço".

## Sessão 4 — Front-end: consumindo a API (55 min)
1. Montar `index.html` + `style.css` básico.
2. `script.js`: `fetch` para listar/criar/concluir/remover tarefas (módulo 09 + 11).
3. Renderizar a lista com `DocumentFragment` (curso de Engenharia de Software (Performance e Otimização)).
4. Commit: "Adiciona front-end consumindo a API".

## Sessão 5 — Filtro, busca com debounce e refinamento (45 min)
1. Adicionar filtro por categoria/status no front-end.
2. Adicionar busca por texto com debounce (curso de Engenharia de Software (Performance e Otimização)).
3. Revisão de clean code (curso de Engenharia de Software (Clean Code e Boas Práticas)): nomes, funções pequenas, remoção de código morto.
4. Commit: "Adiciona filtro e busca com debounce".

## Sessão 6 (opcional) — CI e extensões (40 min)
1. Configurar GitHub Actions (curso de Engenharia de Software (Ferramentas e Workflow)) para rodar os testes a cada push.
2. Escolher uma ideia de extensão (teoria.md) e implementar ao vivo, incentivando os alunos a fazerem o mesmo com outra ideia.

## Encerramento do curso
Reforçar a jornada completa: do "o que é um algoritmo" (módulo 01) até um sistema em camadas, testado, versionado e com CI. Incentivar os alunos a publicarem o projeto final no próprio GitHub como parte do portfólio.

## Pontos de atenção para gravação
- Este é o módulo mais longo do curso — vale MUITO a pena dividir em vídeos curtos e bem delimitados (uma sessão = um vídeo), em vez de uma gravação única de 4-6 horas.
- Sempre reconectar explicitamente cada decisão com o módulo onde ela foi ensinada ("isso aqui é exatamente o padrão do curso de Engenharia de Software (Arquitetura de Software)") — é o que dá ao aluno a sensação de "eu já sei fazer isso", reforçando a retenção do curso inteiro.
