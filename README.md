# Plataforma de Cursos

Uma plataforma com múltiplos cursos técnicos, pensados para serem **gravados em vídeo**, cada um em sua própria pasta, com estrutura didática consistente (teoria, roteiro de aula, exemplos e exercícios com solução comentada).

## Cursos disponíveis

| Curso | Pasta | Status | Descrição |
|---|---|---|---|
| **JavaScript** | [`javascript/`](javascript/README.md) | ✅ Completo (12 módulos) | Do zero absoluto (lógica de programação) até JavaScript avançado e DOM — pré-requisito para todos os outros cursos. |
| **Ciência da Computação** | [`ciencia-da-computacao/`](ciencia-da-computacao/README.md) | 🚧 Em construção (3/18 módulos completos) | Currículo completo de graduação: estruturas de dados, algoritmos, matemática (discreta, álgebra linear, cálculo, estatística), teoria da computação, arquitetura, SO (com shell/scripting em Bash), redes, banco de dados, compiladores, grafos, segurança, sistemas distribuídos, IA/ML, ciência de dados e computação gráfica. |
| **Engenharia de Software** | [`engenharia-de-software/`](engenharia-de-software/README.md) | 🚧 Em construção (6/17 módulos completos) | Padrões de projeto, arquitetura, testes, performance, clean code, workflow, requisitos, modelagem UML, metodologias ágeis, qualidade, gestão de projetos, refatoração, DevOps, DDD/microsserviços, observabilidade/SRE, manutenção e ética. |
| **Fullstack** | [`fullstack/README.md`](fullstack/README.md) | 🚧 Em construção (backend + projeto integrador prontos) | Node.js/APIs REST, front-end, React e infraestrutura AWS — cursos de especialização prática, com um projeto integrador de encerramento. |
| **Engenharia Mecatrônica** | [`engenharia-mecatronica/README.md`](engenharia-mecatronica/README.md) | 🚧 Em construção (0/19 módulos completos) | Mecânica, materiais, eletrônica, sistemas embarcados, controle, automação industrial/CLPs, robótica, pneumática/hidráulica, manufatura e Indústria 4.0 — curso independente dos demais, com exemplos em C/C++ e Ladder. |

## Por que separar em cursos diferentes

Cada curso cobre uma camada de conhecimento que faz sentido sozinha e é reaproveitada por outros cursos:

- **JavaScript** é a base de linguagem — necessário antes de qualquer um dos outros três.
- **Ciência da Computação** (estruturas de dados, algoritmos, complexidade) é independente de framework ou stack — os mesmos conceitos valem em qualquer linguagem, por isso ganham curso próprio em vez de ficarem "presos" dentro do curso de JavaScript.
- **Engenharia de Software** (padrões de projeto, arquitetura, testes, performance, clean code, ferramentas) também é transversal — as mesmas práticas se aplicam a front-end, back-end, mobile etc., por isso não ficam amarradas a uma stack específica.
- **Fullstack** é onde o conhecimento anterior vira produto: back-end com Node, front-end (vanilla e depois React), infraestrutura na nuvem (AWS) e projetos integradores que juntam tudo.
- **Engenharia Mecatrônica** é uma trilha à parte, sem dependência dos cursos de software (usa C/C++ e Ladder em vez de JavaScript) — cobre a formação interdisciplinar de mecânica, eletrônica, controle e automação que sustenta sistemas físicos (robôs, linhas de produção, dispositivos embarcados).

## Convenção de estrutura (vale para todos os cursos)

Cada módulo é uma pasta numerada (`00-...`, `01-...`, etc.) dentro do curso, seguindo sempre a mesma estrutura interna:

```
NN-nome-do-modulo/
├── teoria.md          # conteúdo teórico completo do módulo (a "aula" em texto)
├── roteiro-aula.md    # roteiro para gravar o vídeo: gancho, tópicos, tempos, checklist
├── exemplos/          # arquivos .js, .html ou .sh comentados, prontos para rodar ao vivo durante a aula
├── exercicios/         # enunciados dos exercícios (NN-nome.md)
└── solucoes/           # solução comentada de cada exercício (NN-nome.js ou .md)
```

- **`teoria.md`**: texto corrido, didático, com analogias e exemplos — é a base para falar na aula, não um slide.
- **`roteiro-aula.md`**: divide a aula em blocos com tempo estimado, para saber quanto vai durar o vídeo e não se perder.
- **`exemplos/`**: código para **rodar ao vivo** durante a gravação. Comentado linha a linha nos pontos não óbvios.
- **`exercicios/`**: cada exercício é um `.md` com enunciado, entrada/saída esperada e nível de dificuldade (🟢 fácil / 🟡 médio / 🔴 difícil).
- **`solucoes/`**: solução comentada explicando o *raciocínio*, não só o código — pensada para comentar em vídeo o "porquê", não só o "como".

## Referências cruzadas entre cursos

Como os cursos são interdependentes (ex: um exemplo de Engenharia de Software pode reaproveitar uma classe criada no curso de JavaScript), o material referencia explicitamente **qual curso e módulo** está sendo retomado (ex: "reveja o curso de JavaScript, módulo 07 — POO"), em vez de só um número solto — já que cada curso tem sua própria numeração de módulos, começando em `00`/`01`.

## Ordem sugerida de estudo/gravação

1. **JavaScript** (completo, do módulo 00 ao 11).
2. **Ciência da Computação** (pode intercalar com Engenharia de Software — não há dependência forte entre os dois).
3. **Engenharia de Software**.
4. **Fullstack** — especialmente `backend/01-nodejs-e-apis-rest`, que assume os três cursos anteriores, e o `projeto-integrador`, que fecha a trilha inteira.
5. **Engenharia Mecatrônica** — trilha independente, pode ser seguida em paralelo às demais a qualquer momento (não depende de JavaScript).

## Pré-requisitos técnicos gerais

- Node.js LTS instalado e editor de código (guiado no curso de JavaScript, módulo 00).
- Nenhum conhecimento prévio de programação é necessário para começar pelo curso de JavaScript.
