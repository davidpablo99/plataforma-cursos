# Projetos e Experiências

Coleção de projetos práticos que aplicam os conceitos do [curso de Engenharia Mecatrônica](../README.md) em algo físico, construído e testado — o complemento "mão na massa" da teoria de cada módulo. Diferente do [módulo 19 (Projeto Integrador)](../19-projeto-integrador-de-mecatronica/teoria.md), que é um projeto único de encerramento, esta pasta reúne **vários projetos independentes**, cada um focado em um subconjunto de módulos, para serem feitos ao longo do curso — não só no final.

## Como cada projeto está organizado

```
NN-nome-do-projeto/
├── projeto.md              # objetivo, módulos relacionados, o que será construído, por que é interessante/inovador, dificuldade e habilidades
├── lista-de-materiais.md   # lista de componentes, quantidades e custo estimado (a detalhar)
├── codigo/                 # firmware/scripts do projeto (a desenvolver)
└── diagramas/               # esquemáticos elétricos, desenhos mecânicos, diagramas de fiação (a desenvolver)
```

`projeto.md` já está com o conteúdo completo (o "porquê" e o "o quê" de cada projeto); `lista-de-materiais.md`, `codigo/` e `diagramas/` estão preparados como estrutura, aguardando desenvolvimento — igual à convenção usada nos módulos teóricos do curso.

## Projetos disponíveis

| # | Projeto | Módulos relacionados | Dificuldade |
|---|---|---|---|
| [01](01-banca-de-ensaio-de-tracao-de-materiais/projeto.md) | Banca de Ensaio de Tração de Materiais de Baixo Custo | 02, 04, 07/08, 09, 16 | 🔴 Difícil |
| [02](02-braco-robotico-com-cinematica-inversa/projeto.md) | Braço Robótico de 4 GDL com Cinemática Inversa | 03, 07/08, 09, 10, 12 | 🟡 Médio-difícil |
| [03](03-veiculo-seguidor-de-linha-com-pid/projeto.md) | Veículo Seguidor de Linha com Controle PID | 07/08, 09, 10 | 🟢 Fácil-médio |
| [04](04-estacao-meteorologica-iot/projeto.md) | Estação Meteorológica Conectada (IoT) | 07, 09, 18 | 🟢 Fácil-médio |
| [05](05-mini-fabrica-com-classificacao-por-cor/projeto.md) | Mini Linha de Produção com Classificação por Cor | 09, 11, 18 | 🔴 Difícil |
| [06](06-rastreador-solar-automatico/projeto.md) | Rastreador Solar Automático (Solar Tracker) | 04/05, 09, 10 | 🟡 Médio |
| [07](07-gerador-eolico-de-bancada/projeto.md) | Gerador Eólico de Bancada com Medição de Eficiência | 01, 04, 14, 16 | 🟡 Médio |
| [08](08-protese-mioeletrica-de-mao/projeto.md) | Prótese Mioelétrica de Mão de Baixo Custo | 02/03, 05, 07/08/09, 12 | 🔴 Difícil |
| [09](09-drone-com-estabilizacao-pid/projeto.md) | Drone Quadricóptero com Estabilização por PID | 07/08, 09, 10 | 🔴 Difícil |
| [10](10-manutencao-preditiva-com-acelerometro/projeto.md) | Manutenção Preditiva com Análise de Vibração | 09, 17, 18 | 🟡 Médio-difícil |
| [11](11-impressora-3d-cartesiana-diy/projeto.md) | Impressora 3D Cartesiana Construída do Zero | 03, 06, 07/08, 15 | 🔴 Difícil |
| [12](12-manipulador-pneumatico-com-clp/projeto.md) | Manipulador Pneumático Controlado por CLP | 11, 13 | 🟡 Médio |
| [13](13-gemeo-digital-de-braco-robotico/projeto.md) | Gêmeo Digital de um Braço Robótico | 07/08, 12, 18 | 🔴 Difícil |
| [14](14-luva-exoesqueleto-de-reabilitacao/projeto.md) | Luva Exoesqueleto Assistiva para Reabilitação de Mão | 02, 03, 07/08/09, 12 | 🔴 Difícil |

## Como escolher um projeto

- **Primeiro projeto de controle/embarcados:** comece pelo [03 — Seguidor de Linha](03-veiculo-seguidor-de-linha-com-pid/projeto.md) ou pelo [04 — Estação Meteorológica](04-estacao-meteorologica-iot/projeto.md) — mais simples e rápidos de validar.
- **Ligado à física de materiais (módulo 02):** [01 — Banca de Ensaio de Tração](01-banca-de-ensaio-de-tracao-de-materiais/projeto.md) é o mais direto; [08](08-protese-mioeletrica-de-mao/projeto.md) e [14](14-luva-exoesqueleto-de-reabilitacao/projeto.md) também exigem escolha e dimensionamento de materiais.
- **Foco em automação industrial:** [05](05-mini-fabrica-com-classificacao-por-cor/projeto.md), [12](12-manipulador-pneumatico-com-clp/projeto.md) e [10](10-manutencao-preditiva-com-acelerometro/projeto.md).
- **Mais inovadores / bons para portfólio e feiras de inovação:** [08 — Prótese Mioelétrica](08-protese-mioeletrica-de-mao/projeto.md), [13 — Gêmeo Digital](13-gemeo-digital-de-braco-robotico/projeto.md), [14 — Luva Exoesqueleto](14-luva-exoesqueleto-de-reabilitacao/projeto.md) e [09 — Drone](09-drone-com-estabilizacao-pid/projeto.md) — todos combinam múltiplos módulos e têm forte apelo de originalidade/impacto social.
- **Projetos encadeados:** [13 — Gêmeo Digital](13-gemeo-digital-de-braco-robotico/projeto.md) depende do [02 — Braço Robótico](02-braco-robotico-com-cinematica-inversa/projeto.md) já estar construído; considerar essa ordem.

## Status

Todos os 14 projetos estão com objetivo, módulos relacionados e justificativa já definidos em `projeto.md`. `lista-de-materiais.md`, `codigo/` e `diagramas/` ainda serão desenvolvidos para cada um.
