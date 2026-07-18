# Roteiro de aula — Módulo 03: Testes automatizados

**Duração estimada:** 70–85 min

## Gancho de abertura (1 min)
"Como você sabe que seu código continua funcionando depois de mudar uma linha? Hoje aprendemos a deixar o computador verificar isso por nós, automaticamente."

## Blocos da aula

1. **(5 min)** Por que testar — motivar com um cenário de refatoração "às cegas" vs com testes.
2. **(4 min)** Pirâmide de testes — unitário/integração/E2E, com exemplos concretos de cada um.
3. **(5 min)** Instalar e configurar Jest, rodar o primeiro `test()` ao vivo.
4. **(8 min)** `describe`, matchers principais (`toBe`, `toEqual`, `toThrow`) — reforçar a diferença `toBe` vs `toEqual` com um objeto (reconectando com referências, módulo 05).
5. **(6 min)** Testando funções assíncronas — reconectar com o módulo 09.
6. **(15 min)** Mocks com `jest.fn()` — reconectar EXPLICITAMENTE com a injeção de dependência do módulo 02 deste curso (Arquitetura de Software), mostrando que sem ela, testar ficaria muito mais difícil (tentar mockar uma dependência criada internamente, mostrar a dificuldade).
7. **(8 min)** TDD — ciclo Red-Green-Refactor, construindo uma função pequena começando pelo teste.
8. **(5 min)** Cobertura de testes — rodar `--coverage`, discutir por que 100% não é a meta em si.

## Atividade prática em aula
Pedir para o aluno escrever testes para a classe `Produto` do módulo 07 (`vender`, `valorTotalEmEstoque`), incluindo o caso de erro (`toThrow`) quando o estoque é insuficiente.

## Encerramento
Avisar que o curso Fullstack (Projeto Integrador: projeto final) vai exigir testes para as partes centrais do projeto, e que o módulo 04 deste curso (Performance e Otimização) também usa testes (de benchmark) para validar otimizações.

## Pontos de atenção para gravação
- O bloco de mocks é o mais importante pedagogicamente — mostrar CONCRETAMENTE por que a arquitetura do módulo 02 deste curso (Arquitetura de Software: DI) torna isso fácil, não só afirmar isso.
- Reforçar TDD como disciplina útil, não dogma — deixar claro que testar depois do código também é válido.
