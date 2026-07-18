# Curso de Engenharia Mecatrônica

Curso pensado para ser **gravado em vídeo**, cobrindo a formação interdisciplinar de mecatrônica: mecânica, eletrônica, sistemas de controle, automação industrial e programação embarcada — as quatro áreas que se integram em qualquer sistema mecatrônico real (de um braço robótico a uma linha de produção automatizada).

> Este curso faz parte da [Plataforma de Cursos](../README.md). Diferente de Ciência da Computação e Engenharia de Software, este curso não depende do curso de [JavaScript](../javascript/README.md) — os exemplos de código usam **C/C++** (padrão em sistemas embarcados) e **lógica Ladder** (padrão em CLPs), não JavaScript. O módulo 01 de JavaScript (lógica de programação) é uma referência útil, mas não obrigatória, para quem nunca programou antes do módulo 08 (Programação para Sistemas Embarcados).

## Como este material está organizado

Cada módulo é uma pasta numerada (`01-...`, `02-...`, etc.) e segue **sempre** a mesma estrutura interna:

```
NN-nome-do-modulo/
├── teoria.md          # conteúdo teórico completo do módulo (a "aula" em texto)
├── roteiro-aula.md    # roteiro para gravar o vídeo: gancho, tópicos, tempos, checklist
├── exemplos/          # exemplos prontos para apresentar ao vivo (código C/Ladder, cálculos, diagramas)
├── exercicios/         # enunciados dos exercícios (NN-nome.md)
└── solucoes/           # solução comentada de cada exercício (NN-nome.md ou .c)
```

Diferente dos cursos de software, nem todo módulo é essencialmente "código": módulos de mecânica, materiais e termodinâmica (01, 02, 14) têm `exemplos/` centrados em **problemas resolvidos e diagramas**, enquanto módulos de eletrônica, embarcados e automação (04–11) combinam **circuitos, firmware em C e lógica Ladder**.

## Sumário do curso

| Módulo | Tema | Objetivo | Status |
|---|---|---|---|
| [01](01-fundamentos-de-mecanica-estatica-e-dinamica/teoria.md) | Fundamentos de Mecânica (Estática e Dinâmica) | Vetores, estática, cinemática, dinâmica e vibrações | 🚧 Planejado |
| [02](02-resistencia-dos-materiais-e-materiais-de-engenharia/teoria.md) | Resistência dos Materiais e Materiais de Engenharia | Tensão/deformação, flexão, fadiga, seleção de materiais | 🚧 Planejado |
| [03](03-desenho-tecnico-e-cad/teoria.md) | Desenho Técnico e CAD | Projeções, cotas/tolerâncias, modelagem 3D, prototipagem | 🚧 Planejado |
| [04](04-circuitos-eletricos/teoria.md) | Circuitos Elétricos | Lei de Ohm, Kirchhoff, CA/CC, instrumentos de medição | 🚧 Planejado |
| [05](05-eletronica-analogica/teoria.md) | Eletrônica Analógica | Diodos, transistores, amp-ops, filtros, condicionamento de sinal | 🚧 Planejado |
| [06](06-eletronica-digital/teoria.md) | Eletrônica Digital | Álgebra booleana, portas lógicas, circuitos sequenciais, conversores A/D-D/A | 🚧 Planejado |
| [07](07-microcontroladores-e-sistemas-embarcados/teoria.md) | Microcontroladores e Sistemas Embarcados | GPIO, interrupções, UART/I2C/SPI, PWM, Arduino/ESP32/STM32 | 🚧 Planejado |
| [08](08-programacao-para-sistemas-embarcados/teoria.md) | Programação para Sistemas Embarcados | C/C++ embarcado, máquinas de estado, interrupções, firmware | 🚧 Planejado |
| [09](09-sensores-e-atuadores/teoria.md) | Sensores e Atuadores | Sensores de posição/força/temperatura, motores, servos, calibração | 🚧 Planejado |
| [10](10-sistemas-de-controle/teoria.md) | Sistemas de Controle | Malha aberta/fechada, PID, estabilidade, controle digital | 🚧 Planejado |
| [11](11-automacao-industrial-e-clps/teoria.md) | Automação Industrial e CLPs | CLPs, linguagem Ladder, redes industriais, IHM/SCADA | 🚧 Planejado |
| [12](12-robotica/teoria.md) | Robótica | Cinemática direta/inversa, graus de liberdade, controle de trajetória | 🚧 Planejado |
| [13](13-pneumatica-e-hidraulica/teoria.md) | Pneumática e Hidráulica | Cilindros, válvulas, bombas, circuitos eletropneumáticos | 🚧 Planejado |
| [14](14-termodinamica-e-mecanica-dos-fluidos/teoria.md) | Termodinâmica e Mecânica dos Fluidos | Leis da termodinâmica, transferência de calor, escoamento | 🚧 Planejado |
| [15](15-manufatura-e-processos-de-fabricacao/teoria.md) | Manufatura e Processos de Fabricação | Usinagem, CNC, manufatura aditiva, metrologia | 🚧 Planejado |
| [16](16-instrumentacao-industrial/teoria.md) | Instrumentação Industrial | Malha de medição, calibração, transmissores, P&ID | 🚧 Planejado |
| [17](17-manutencao-industrial-e-confiabilidade/teoria.md) | Manutenção Industrial e Confiabilidade | Manutenção preditiva, MTBF/MTTR, RCM, gestão de ativos | 🚧 Planejado |
| [18](18-industria-4-0-e-iot-industrial/teoria.md) | Indústria 4.0 e IoT Industrial | IIoT, MQTT/OPC-UA, digital twins, segurança OT | 🚧 Planejado |
| [19](19-projeto-integrador-de-mecatronica/teoria.md) | Projeto Integrador de Mecatrônica | Integração de mecânica, eletrônica, controle e firmware num projeto real | 🚧 Planejado |

**Ordem recomendada:** siga a numeração — ela segue a progressão clássica de um curso de mecatrônica: fundamentos mecânicos (01–03) → fundamentos elétricos/eletrônicos (04–06) → embarcados e controle (07–10) → automação e sistemas integrados (11–18) → projeto final (19), que integra tudo.

## Por que este curso existe separadamente

Mecatrônica é uma formação interdisciplinar por definição — mecânica, eletrônica, controle e software convergem num mesmo sistema físico. Diferente dos outros cursos da plataforma (focados em software), aqui o "código" é só uma das quatro pernas: um projeto mecatrônico falha se qualquer uma delas (mecânica, eletrônica, controle ou firmware) estiver mal resolvida. Por isso o curso tem módulos de cálculo/física aplicada e de hardware que não existem nos cursos de software.

## Projetos e experiências

Além dos 19 módulos teóricos, a pasta **[`projetos-e-experiencias/`](projetos-e-experiencias/README.md)** reúne 14 projetos práticos independentes (do ensaio de tração de materiais a prótese mioelétrica, drone e gêmeo digital), cada um mapeado aos módulos que aplica — pensados para serem feitos ao longo do curso, não só no final. É diferente do módulo 19 (Projeto Integrador), que é o projeto único de encerramento.

## O que vem depois deste curso

- **[Automação Industrial e CLPs](11-automacao-industrial-e-clps/teoria.md)** e **[Indústria 4.0](18-industria-4-0-e-iot-industrial/teoria.md)** conectam com conceitos de sistemas distribuídos e IoT também tratados no curso de [Ciência da Computação](../ciencia-da-computacao/README.md), para quem quiser aprofundar o lado puramente computacional.
- O **[Projeto Integrador de Mecatrônica](19-projeto-integrador-de-mecatronica/teoria.md)** fecha a trilha construindo um sistema físico completo, do sensor ao atuador.

## Convenções usadas no material

- **`teoria.md`**: texto corrido, didático, com analogias, cálculos resolvidos e diagramas — é a base para falar na aula.
- **`roteiro-aula.md`**: divide a aula em blocos com tempo estimado.
- **`exemplos/`**: material para apresentar/rodar ao vivo — código C (`.c`) para embarcados, lógica Ladder para CLPs, ou problemas resolvidos em `.md` para os módulos de mecânica/física.
- **`exercicios/`**: cada exercício é um `.md` com enunciado, dados/entrada e nível de dificuldade (🟢 fácil / 🟡 médio / 🔴 difícil).
- **`solucoes/`**: solução comentada explicando o *raciocínio* (cálculo, circuito ou lógica), não só o resultado final.

## Pré-requisitos técnicos

- Matemática do ensino médio (trigonometria, vetores, funções) — aprofundada nos módulos 01–02 deste curso.
- Nenhum conhecimento prévio de programação é necessário até o módulo 07; o módulo 08 assume lógica de programação básica (equivalente ao módulo 01 do curso de [JavaScript](../javascript/README.md)).
- Acesso a um kit de prototipagem (ex: Arduino ou ESP32) e multímetro é recomendado a partir do módulo 04 para acompanhar os exemplos práticos.

## Carga horária estimada

~30–40 horas de conteúdo gravado distribuídas em 19 módulos — curso ainda **inteiramente planejado**: cada módulo está com a estrutura de pastas preparada (`teoria.md` e `roteiro-aula.md` com objetivo e tópicos previstos, e pastas `exemplos/`, `exercicios/`, `solucoes/` vazias) aguardando desenvolvimento de conteúdo.
