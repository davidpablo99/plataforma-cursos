# Roteiro de aula — Módulo 02: Arquitetura de software

**Duração estimada:** 75–90 min

## Gancho de abertura (1 min)
"Até agora escrevemos código que FUNCIONA. Hoje aprendemos a escrever código que continua fácil de mudar daqui a 6 meses — essa é a diferença entre um script e um sistema de verdade."

## Blocos da aula

1. **(6 min)** Acoplamento e coesão — reescrever `processarPedido` ao vivo, separando as 3 responsabilidades.
2. **(15 min)** SOLID — passar por cada letra com um exemplo curto e concreto em JS, sem tentar formalizar demais (o objetivo é intuição prática, não decoreba acadêmica).
3. **(10 min)** Injeção de dependência — construir o exemplo de `processarPagamento`, mostrar como isso facilita trocar o "gateway" e antecipar por que isso ajuda em testes (módulo 03 deste curso (Testes Automatizados)).
4. **(12 min)** Camadas — construir `UsuarioRepositorio` + `UsuarioServico` ao vivo, reforçando que a camada de serviço não sabe COMO os dados são persistidos.
5. **(6 min)** MVC — mapear o exemplo de camadas para a nomenclatura Model/View/Controller.
6. **(8 min)** Clean Architecture — desenhar o diagrama de círculos concêntricos no quadro, discutir o exemplo de trocar de banco de dados.
7. **(8 min)** Organização de pastas por funcionalidade vs por tipo técnico — mostrar os dois lado a lado, discutir o trade-off.

## Atividade prática em aula
Pedir para o aluno pegar a classe `Biblioteca` do módulo 07 e refatorá-la em camadas: um `LivroRepositorio` (simulado em memória) separado de um `BibliotecaServico` que recebe o repositório por injeção de dependência.

## Encerramento
Avisar que o curso Fullstack (Node.js e Backend: Node/backend) vai aplicar essa separação em camadas de verdade, com rotas HTTP reais, e que o módulo 03 deste curso (Testes Automatizados) vai mostrar como a injeção de dependência torna tudo isso testável.

## Pontos de atenção para gravação
- Este é um módulo mais abstrato — usar SEMPRE um exemplo de código concreto para cada conceito, nunca deixar só na teoria/slide.
- Deixar claro que SOLID e Clean Architecture são **ferramentas de julgamento**, não leis rígidas — aplicar demais (over-engineering) num projeto pequeno é tão problemático quanto não aplicar nada num projeto grande.
