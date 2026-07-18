# Roteiro de aula — Módulo 07: Programação Orientada a Objetos

**Duração estimada:** 70–90 min (recomendado dividir em 3 vídeos: "classes e this" / "encapsulamento e herança" / "protótipos, static e composição")

## Gancho de abertura (1 min)
"Até agora nossos objetos eram avulsos. Hoje aprendemos a criar 'moldes' que geram quantos objetos quisermos, todos seguindo a mesma estrutura — é assim que sistemas profissionais organizam entidades do mundo real."

## Blocos da aula

1. **(5 min)** Motivar com objetos literais repetidos — mostrar a dor de duplicar a mesma estrutura para `usuario1`/`usuario2`.
2. **(8 min)** `class`, `constructor`, `new`, métodos — construir `Usuario` ao vivo.
3. **(8 min)** `this` — a regra prática (objeto à esquerda do ponto). Provocar o erro ao vivo tirando o método do objeto (`const solto = ana.saudar`) e chamando solto().
4. **(10 min)** Encapsulamento com `#campo` privado + getter — construir `ContaBancaria` ao vivo, mostrar o erro ao tentar acessar `#saldo` de fora.
5. **(10 min)** Herança com `extends`/`super` — construir `Funcionario` → `Gerente`, reforçando que `super()` deve vir antes de qualquer `this`.
6. **(8 min)** Protótipos — `Object.getPrototypeOf`, `hasOwnProperty`, explicar por que métodos não duplicam na memória.
7. **(5 min)** `static` — contador de instâncias criadas, método fábrica (`criarConvidado`).
8. **(8 min)** Composição vs herança — construir o exemplo do pato ao vivo, discutir o trade-off.

## Atividade prática em aula
Pedir para o aluno modelar `Produto` (nome, preço, estoque) com um método `vender(quantidade)` que reduz o estoque e lança erro se não houver estoque suficiente (prepara o terreno para o módulo 08, tratamento de erros).

## Encerramento
Avisar que o próximo módulo (tratamento de erros) vai usar `throw`/`try/catch` em conjunto com essas classes — e que POO vai reaparecer com força no curso de Engenharia de Software (Padrões de Projeto e Arquitetura de Software).

## Pontos de atenção para gravação
- `this` é historicamente confuso — vale reforçar a regra "objeto à esquerda do ponto" várias vezes com exemplos diferentes.
- Reforçar "favoreça composição sobre herança" com um exemplo concreto de herança que ficou rígida, não só como frase de efeito.
