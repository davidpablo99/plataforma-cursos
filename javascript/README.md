# Curso de JavaScript — do zero à linguagem completa

Curso pensado para ser **gravado em vídeo**, voltado a quem **nunca programou**. Sai da lógica de programação pura, passa por todo o JavaScript (sintaxe, POO, assincronismo) e fecha com DOM/eventos no navegador — a base de linguagem necessária antes dos cursos de Ciência da Computação, Engenharia de Software e Fullstack desta plataforma.

> Este curso faz parte da [Plataforma de Cursos](../README.md). Depois de completá-lo, siga para o curso de [Ciência da Computação](../ciencia-da-computacao/README.md) e/ou [Engenharia de Software](../engenharia-de-software/README.md).

## Como este material está organizado

Cada módulo é uma pasta numerada (`00-...`, `01-...`, etc.) e segue **sempre** a mesma estrutura interna:

```
NN-nome-do-modulo/
├── teoria.md          # conteúdo teórico completo do módulo (a "aula" em texto)
├── roteiro-aula.md    # roteiro para gravar o vídeo: gancho, tópicos, tempos, checklist
├── exemplos/          # arquivos .js (ou .html) comentados, prontos para rodar ao vivo durante a aula
├── exercicios/         # enunciados dos exercícios (NN-nome.md)
└── solucoes/           # solução comentada de cada exercício (NN-nome.js)
```

**Ordem de gravação/estudo recomendada:** siga a numeração dos módulos. Cada um assume que os anteriores já foram dados. Os módulos 00–06 formam a base absoluta (não pule, mesmo que pareça "fácil demais" para gravar — é aqui que o aluno iniciante quebra a cara).

## Sumário do curso

### Parte 1 — Fundamentos e lógica
| Módulo | Tema | Objetivo |
|---|---|---|
| [00](00-preparacao-ambiente/teoria.md) | Preparação do ambiente | Instalar Node, editor, extensões, rodar o primeiro script |
| [01](01-logica-de-programacao/teoria.md) | Lógica de programação | Pensar como um programador antes de escrever código: algoritmos, pseudocódigo, fluxogramas |
| [02](02-fundamentos-javascript/teoria.md) | Fundamentos de JavaScript | Variáveis, tipos, operadores, sintaxe básica |
| [03](03-estruturas-de-controle/teoria.md) | Estruturas de controle | if/else, switch, laços de repetição |
| [04](04-funcoes/teoria.md) | Funções | Declaração, arrow functions, escopo, closures, recursão |
| [05](05-arrays-e-objetos/teoria.md) | Arrays e objetos | As duas estruturas de dados mais usadas do JS, do básico ao avançado |
| [06](06-strings-numeros-datas/teoria.md) | Strings, números e datas | Manipulação de texto, matemática e datas no dia a dia |

### Parte 2 — JavaScript avançado
| Módulo | Tema | Objetivo |
|---|---|---|
| [07](07-poo-javascript/teoria.md) | Programação Orientada a Objetos | Protótipos, classes, herança, encapsulamento, composição |
| [08](08-tratamento-de-erros/teoria.md) | Tratamento de erros e debugging | try/catch, erros customizados, DevTools, depuração |
| [09](09-assincronismo/teoria.md) | Assincronismo | Event loop, callbacks, Promises, async/await |
| [10](10-modulos-e-npm/teoria.md) | Módulos e ecossistema npm | CommonJS vs ES Modules, npm, organização de projeto |
| [11](11-dom-e-eventos/teoria.md) | DOM e eventos | Manipular páginas web, eventos, formulários |

## O que vem depois deste curso

Este curso cobre a **linguagem** JavaScript e sua interação com o navegador. Os próximos passos, em cursos separados desta plataforma:

- **[Ciência da Computação](../ciencia-da-computacao/README.md)**: estruturas de dados avançadas (pilhas, filas, listas ligadas, árvores) e algoritmos/complexidade (Big O, busca, ordenação) — conceitos que valem para qualquer linguagem, não só JS.
- **[Engenharia de Software](../engenharia-de-software/README.md)**: padrões de projeto, arquitetura, testes automatizados, performance e clean code — como organizar sistemas reais, em equipe, a longo prazo.
- **[Fullstack](../fullstack/README.md)**: Node.js e APIs REST, front-end com frameworks, e um projeto integrador que junta tudo (incluindo o que foi aprendido aqui).

## Convenções usadas no material

- **`teoria.md`**: texto corrido, didático, com analogias e exemplos — é a base para você falar na aula, não um slide.
- **`roteiro-aula.md`**: divide a aula em blocos com tempo estimado, para você saber quanto vai durar o vídeo e não se perder.
- **`exemplos/`**: código para **rodar ao vivo** durante a gravação (com `node arquivo.js` a partir do módulo 00). São comentados linha a linha nos pontos não óbvios.
- **`exercicios/`**: cada exercício é um `.md` com enunciado, entrada/saída esperada e nível de dificuldade (🟢 fácil / 🟡 médio / 🔴 difícil).
- **`solucoes/`**: solução comentada explicando o *raciocínio*, não só o código — pensada para você comentar em vídeo o "porquê", não só o "como".

## Pré-requisitos técnicos

- Node.js LTS instalado (guiado no módulo 00).
- Editor de código (recomendado VS Code, também no módulo 00).
- Nenhum conhecimento prévio de programação é necessário.

## Carga horária estimada

~35–45 horas de conteúdo gravado (variando com o ritmo didático), distribuídas em 12 módulos. Dá para fatiar em uma trilha de vídeos curtos (15–25 min cada) seguindo os blocos do `roteiro-aula.md` de cada módulo.
