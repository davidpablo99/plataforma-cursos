# Curso de Engenharia de Software

Curso pensado para ser **gravado em vídeo**, cobrindo as práticas que separam "código que funciona" de "sistema sustentável em produção, mantido por um time": padrões de projeto, arquitetura, testes automatizados, performance, clean code e as ferramentas de workflow do dia a dia. Assim como o curso de Ciência da Computação, o conteúdo aqui é conceitualmente independente de stack — os exemplos usam JavaScript/Node como veículo.

> Este curso faz parte da [Plataforma de Cursos](../README.md). **Pré-requisito:** curso de [JavaScript](../javascript/README.md) completo (especialmente módulos 04 — funções, 07 — POO, e 08 — tratamento de erros).

## Como este material está organizado

Cada módulo é uma pasta numerada (`01-...`, `02-...`, etc.) e segue **sempre** a mesma estrutura interna:

```
NN-nome-do-modulo/
├── teoria.md          # conteúdo teórico completo do módulo (a "aula" em texto)
├── roteiro-aula.md    # roteiro para gravar o vídeo: gancho, tópicos, tempos, checklist
├── exemplos/          # arquivos .js comentados, prontos para rodar ao vivo durante a aula
├── exercicios/         # enunciados dos exercícios (NN-nome.md)
└── solucoes/           # solução comentada de cada exercício (NN-nome.js)
```

## Sumário do curso

| Módulo | Tema | Objetivo | Status |
|---|---|---|---|
| [01](01-padroes-de-projeto/teoria.md) | Padrões de projeto | Catálogo completo do GoF adaptado a JS: criacionais, estruturais e comportamentais | ✅ Completo |
| [02](02-arquitetura-de-software/teoria.md) | Arquitetura de software | SOLID, camadas, MVC, Clean Architecture, injeção de dependência | ✅ Completo |
| [03](03-testes-automatizados/teoria.md) | Testes automatizados | Por que testar, tipos de teste, TDD, testando com Jest e mocks | ✅ Completo |
| [04](04-performance-e-otimizacao/teoria.md) | Performance e otimização | Profiling, complexidade escondida, memória, debounce/throttle | ✅ Completo |
| [05](05-clean-code-boas-praticas/teoria.md) | Clean code e boas práticas | Nomenclatura, funções pequenas, DRY com moderação, code smells | ✅ Completo |
| [06](06-ferramentas-e-workflow/teoria.md) | Ferramentas e workflow | Git/GitHub, ESLint/Prettier, bundlers, CI com GitHub Actions | ✅ Completo |
| [07](07-engenharia-de-requisitos/teoria.md) | Engenharia de requisitos | Elicitação, especificação, priorização e rastreabilidade de requisitos | 🚧 Planejado |
| [08](08-modelagem-de-software-uml/teoria.md) | Modelagem de software (UML) | Diagramas de classes, sequência, casos de uso, atividades e estados | 🚧 Planejado |
| [09](09-metodologias-ageis/teoria.md) | Metodologias ágeis | Scrum, Kanban, XP, estimativas e métricas ágeis | 🚧 Planejado |
| [10](10-qualidade-de-software-e-metricas/teoria.md) | Qualidade de software e métricas | ISO/IEC 25010, métricas de código, QA vs QC, dívida técnica | 🚧 Planejado |
| [11](11-gerencia-de-projetos-de-software/teoria.md) | Gerência de projetos de software | Ciclo de vida de projetos, cronograma, riscos, estimativas | 🚧 Planejado |
| [12](12-refatoracao-e-codigo-legado/teoria.md) | Refatoração e código legado | Code smells, catálogo de refatorações, estratégias para legado | 🚧 Planejado |
| [13](13-devops-e-integracao-continua/teoria.md) | DevOps e integração/entrega contínua | Cultura DevOps, CI/CD, pipelines, deploys progressivos | 🚧 Planejado |
| [14](14-domain-driven-design-e-microsservicos/teoria.md) | Domain-Driven Design e microsserviços | Linguagem ubíqua, bounded contexts, agregados, comunicação entre serviços | 🚧 Planejado |
| [15](15-observabilidade-monitoramento-e-confiabilidade/teoria.md) | Observabilidade, monitoramento e confiabilidade (SRE) | Logs/métricas/traces, SLIs/SLOs, incident response, resiliência | 🚧 Planejado |
| [16](16-manutencao-de-software-e-engenharia-reversa/teoria.md) | Manutenção de software e engenharia reversa | Tipos de manutenção, engenharia reversa, testes de caracterização | 🚧 Planejado |
| [17](17-etica-e-aspectos-profissionais/teoria.md) | Ética e aspectos profissionais | Ética profissional, LGPD/GDPR, propriedade intelectual, impacto social | 🚧 Planejado |

**Ordem recomendada:** siga a numeração — arquitetura (02) usa exemplos de padrões (01); testes (03) depende de injeção de dependência (visto em 02); performance (04) retoma complexidade do curso de Ciência da Computação. Os módulos 07–17 (planejados) devem entrar antes de 01–06 numa trilha formal de graduação (requisitos e modelagem antecedem padrões/arquitetura), mas seguem numerados na sequência em que foram adicionados a este curso.

## Por que este curso existe separadamente

Padrões de projeto, arquitetura, testes e clean code não são exclusivos de JavaScript — são práticas de engenharia que se aplicam a qualquer stack (back-end, front-end, mobile). Mantê-las num curso próprio evita reamarrar esse conhecimento a uma linguagem específica, e permite aprofundar mais do que caberia dentro de um curso introdutório de linguagem.

## O que vem depois deste curso

- **[Fullstack](../fullstack/README.md)**: aplica arquitetura em camadas (módulo 02) e testes (módulo 03) num projeto real com Node/Express, culminando no projeto integrador.

## Convenções usadas no material

- **`teoria.md`**: texto corrido, didático, com exemplos de código reais — é a base para falar na aula.
- **`roteiro-aula.md`**: divide a aula em blocos com tempo estimado (vários módulos aqui recomendam dividir em 2-4 vídeos).
- **`exemplos/`**: código para **rodar ao vivo** durante a gravação.
- **`exercicios/`**: cada exercício é um `.md` com enunciado e nível de dificuldade (🟢 fácil / 🟡 médio / 🔴 difícil).
- **`solucoes/`**: solução comentada explicando o *raciocínio*, não só o código.

## Pré-requisitos técnicos

- Curso de [JavaScript](../javascript/README.md) completo.
- Recomendado (não obrigatório): curso de [Ciência da Computação](../ciencia-da-computacao/README.md), especialmente para o módulo 04 (Performance), que retoma complexidade algorítmica.
- Node.js LTS instalado.

## Carga horária estimada

~15–20 horas de conteúdo gravado nos 6 módulos completos (01–06) — o módulo 01 (Padrões de Projeto) é o mais extenso e recomenda-se dividi-lo em 4 vídeos (ver seu `roteiro-aula.md`). Os módulos 07–17 estão com a estrutura de pastas preparada (`teoria.md` e `roteiro-aula.md` com tópicos previstos, e pastas `exemplos/`, `exercicios/`, `solucoes/` vazias) aguardando desenvolvimento de conteúdo.
