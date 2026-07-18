# Curso de Ciência da Computação

Curso pensado para ser **gravado em vídeo**, cobrindo estruturas de dados e algoritmos de forma independente de framework ou stack — os conceitos aqui valem para qualquer linguagem, e os exemplos usam JavaScript apenas como veículo de demonstração.

> Este curso faz parte da [Plataforma de Cursos](../README.md). **Pré-requisito:** curso de [JavaScript](../javascript/README.md) (pelo menos até o módulo 07 — POO — e o módulo 04 — funções/recursão).

## Como este material está organizado

Cada módulo é uma pasta numerada (`01-...`, `02-...`, etc.) e segue **sempre** a mesma estrutura interna:

```
NN-nome-do-modulo/
├── teoria.md          # conteúdo teórico completo do módulo (a "aula" em texto)
├── roteiro-aula.md    # roteiro para gravar o vídeo: gancho, tópicos, tempos, checklist
├── exemplos/          # arquivos .js (ou .sh, no módulo 09) comentados, prontos para rodar ao vivo durante a aula
├── exercicios/         # enunciados dos exercícios (NN-nome.md)
└── solucoes/           # solução comentada de cada exercício (NN-nome.js, .sh ou .md)
```

## Sumário do curso

| Módulo | Tema | Objetivo | Status |
|---|---|---|---|
| [01](01-estruturas-de-dados-avancadas/teoria.md) | Estruturas de dados avançadas | Pilhas, filas, listas ligadas, Map/Set, árvores | ✅ Completo |
| [02](02-algoritmos-e-complexidade/teoria.md) | Algoritmos e complexidade | Big O, busca linear/binária, ordenação, recursão e memoização | ✅ Completo |
| [03](03-matematica-discreta-e-logica/teoria.md) | Matemática discreta e lógica | Lógica proposicional/predicados, conjuntos, relações, indução, combinatória | 🚧 Planejado |
| [04](04-algebra-linear-para-computacao/teoria.md) | Álgebra linear para computação | Vetores, matrizes, transformações lineares, autovalores/autovetores | 🚧 Planejado |
| [05](05-calculo-e-metodos-numericos/teoria.md) | Cálculo e métodos numéricos | Derivadas, integrais, otimização, gradiente descendente | 🚧 Planejado |
| [06](06-probabilidade-e-estatistica/teoria.md) | Probabilidade e estatística | Probabilidade, distribuições, inferência, Teorema de Bayes | 🚧 Planejado |
| [07](07-teoria-da-computacao-e-linguagens-formais/teoria.md) | Teoria da computação e linguagens formais | Autômatos, expressões regulares, máquinas de Turing, P vs NP | 🚧 Planejado |
| [08](08-arquitetura-e-organizacao-de-computadores/teoria.md) | Arquitetura e organização de computadores | Representação de dados, portas lógicas, CPU, memória, pipeline | 🚧 Planejado |
| [09](09-sistemas-operacionais/teoria.md) | Sistemas operacionais | Processos, threads, escalonamento, memória virtual, sistemas de arquivos e shell/scripting em Bash | ✅ Completo |
| [10](10-redes-de-computadores/teoria.md) | Redes de computadores | OSI/TCP-IP, roteamento, TCP/UDP, HTTP/DNS, sockets | 🚧 Planejado |
| [11](11-banco-de-dados/teoria.md) | Banco de dados | Modelagem ER, SQL, normalização, transações/ACID, NoSQL | 🚧 Planejado |
| [12](12-compiladores-e-interpretadores/teoria.md) | Compiladores e interpretadores | Análise léxica/sintática/semântica, geração de código, interpretadores | 🚧 Planejado |
| [13](13-grafos-e-algoritmos-em-grafos/teoria.md) | Grafos e algoritmos em grafos | BFS/DFS, caminhos mínimos, árvore geradora mínima, ordenação topológica | 🚧 Planejado |
| [14](14-seguranca-da-informacao-e-criptografia/teoria.md) | Segurança da informação e criptografia | Criptografia simétrica/assimétrica, hashing, OWASP Top 10, OAuth/JWT | 🚧 Planejado |
| [15](15-sistemas-distribuidos-e-computacao-em-nuvem/teoria.md) | Sistemas distribuídos e computação em nuvem | Teorema CAP, RPC/mensageria, escalabilidade, containers, IaaS/PaaS/SaaS | 🚧 Planejado |
| [16](16-inteligencia-artificial-e-machine-learning/teoria.md) | Inteligência artificial e machine learning | Busca heurística, aprendizado supervisionado/não supervisionado, redes neurais | 🚧 Planejado |
| [17](17-ciencia-de-dados/teoria.md) | Ciência de dados | ETL, análise exploratória, visualização, storytelling com dados | 🚧 Planejado |
| [18](18-computacao-grafica/teoria.md) | Computação gráfica | Pipeline gráfico, transformações 2D/3D, cor e sombreamento | 🚧 Planejado |

## Por que este curso existe separadamente

Estruturas de dados e algoritmos são a base teórica da computação — os mesmos conceitos (pilha, fila, árvore, Big O, busca binária) se aplicam em JavaScript, Python, Java ou qualquer outra linguagem. Separar esse conteúdo do curso de JavaScript evita amarrar conhecimento fundamental e duradouro a uma linguagem específica, e permite que quem já sabe outra linguagem aproveite este curso sem precisar refazer o curso de JavaScript inteiro (desde que já saiba a sintaxe usada nos exemplos).

## O que vem depois deste curso

- **[Engenharia de Software](../engenharia-de-software/README.md)**: usa recursão e complexidade (módulo 02 deste curso) como base para discutir performance de sistemas reais.
- **[Fullstack](../fullstack/README.md)**: aplica estruturas de dados (ex: `Map` para índices, filas para processamento) em contextos de API e front-end.

## Convenções usadas no material

- **`teoria.md`**: texto corrido, didático, com analogias e exemplos — é a base para falar na aula, não um slide.
- **`roteiro-aula.md`**: divide a aula em blocos com tempo estimado.
- **`exemplos/`**: código para **rodar ao vivo** durante a gravação (`node arquivo.js`; no módulo 09, `bash arquivo.sh`).
- **`exercicios/`**: cada exercício é um `.md` com enunciado, entrada/saída esperada e nível de dificuldade (🟢 fácil / 🟡 médio / 🔴 difícil).
- **`solucoes/`**: solução comentada explicando o *raciocínio*, não só o código.

## Pré-requisitos técnicos

- Ter completado (ou já dominar) o curso de [JavaScript](../javascript/README.md), especialmente funções/recursão (módulo 04), arrays/objetos (módulo 05) e POO (módulo 07).
- Node.js LTS instalado.

## Carga horária estimada

~7–9 horas de conteúdo gravado nos 3 módulos completos (01, 02 e 09), distribuídas em módulos densos — cada um comporta ser dividido em 2-3 vídeos menores seguindo os blocos do `roteiro-aula.md` (o módulo 09 recomenda 3 vídeos). Os módulos 03–08 e 10–18 estão com a estrutura de pastas preparada (`teoria.md` e `roteiro-aula.md` com tópicos previstos, e pastas `exemplos/`, `exercicios/`, `solucoes/` vazias) aguardando desenvolvimento de conteúdo.
