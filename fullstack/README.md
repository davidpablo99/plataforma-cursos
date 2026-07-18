# Curso Fullstack

Curso de especialização prática: pega tudo que foi construído nos cursos de [JavaScript](../javascript/README.md), [Ciência da Computação](../ciencia-da-computacao/README.md) e [Engenharia de Software](../engenharia-de-software/README.md) e aplica na construção de produtos reais — back-end, front-end (vanilla e depois React) e infraestrutura na nuvem — fechando com um projeto integrador de ponta a ponta.

> Este curso faz parte da [Plataforma de Cursos](../README.md). **Pré-requisito:** os três cursos citados acima (pelo menos JavaScript completo; Ciência da Computação e Engenharia de Software fortemente recomendados antes do projeto integrador).

## Estrutura do curso

Diferente dos outros cursos da plataforma (que são uma sequência linear de módulos `00, 01, 02...`), o curso Fullstack é organizado por **área de especialização**, já que cada área tem seu próprio ritmo e pode ser estudada de forma independente (exceto o projeto integrador, que exige o back-end pronto):

| Pasta | Status | Conteúdo |
|---|---|---|
| [`backend/`](backend/01-nodejs-e-apis-rest/teoria.md) | ✅ Completo | Módulo 01 — Node.js e APIs REST: Express, rotas, middlewares, arquitetura em camadas aplicada a uma API real |
| [`frontend/`](frontend/README.md) | 🚧 Em construção | Tópicos de front-end além do vanilla JS/DOM (build tools, acessibilidade, Web Components) |
| [`react/`](react/README.md) | 🚧 Em construção | Componentes, hooks, roteamento, consumo da API do backend |
| [`infraestrutura-aws/`](infraestrutura-aws/README.md) | 🚧 Em construção | Deploy da API e do front-end na AWS, banco gerenciado, CI/CD até produção |
| [`projeto-integrador/`](projeto-integrador/teoria.md) | ✅ Completo | Projeto final "Gerenciador de Tarefas": back-end Express + front-end vanilla JS, testado, em camadas — integra os 4 cursos da plataforma |

## Ordem recomendada

1. **`backend/01-nodejs-e-apis-rest/`** — pré-requisito direto para o projeto integrador.
2. **`frontend/`** e **`react/`** (quando publicados) — podem ser estudados em paralelo ao backend.
3. **`projeto-integrador/`** — feche o curso (e a plataforma) construindo a aplicação completa descrita em `projeto-integrador/teoria.md`, que já vem com uma implementação de referência funcional em `projeto-integrador/src/`.
4. **`infraestrutura-aws/`** (quando publicado) — coloque o projeto integrador em produção.

## Convenções usadas no material

- **`teoria.md`** / **`roteiro-aula.md`** / **`exemplos/`** / **`exercicios/`** / **`solucoes/`**: mesma convenção dos demais cursos da plataforma (ver [README raiz](../README.md)).
- O `projeto-integrador/` tem uma pasta adicional, **`src/`**, com a implementação de referência completa e funcional do projeto — não é um exemplo isolado, é a aplicação inteira, pronta para rodar (ver `projeto-integrador/src/README.md`).

## Pré-requisitos técnicos

- Node.js LTS instalado.
- Curso de [JavaScript](../javascript/README.md) completo.
- Recomendado: cursos de [Ciência da Computação](../ciencia-da-computacao/README.md) e [Engenharia de Software](../engenharia-de-software/README.md) completos antes do `projeto-integrador/`.

## Carga horária estimada

`backend/01-nodejs-e-apis-rest`: ~4-5 horas. `projeto-integrador`: ~4-6 horas (4 a 6 vídeos, ver `roteiro-aula.md`). As pastas em construção (`frontend/`, `react/`, `infraestrutura-aws/`) terão suas próprias estimativas quando o conteúdo for publicado.
