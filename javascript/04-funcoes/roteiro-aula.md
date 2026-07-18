# Roteiro de aula — Módulo 04: Funções

**Duração estimada:** 55–65 min (recomendado dividir em 2-3 vídeos: "fundamentos de função" / "escopo e closures" / "recursão e funções como valores")

## Gancho de abertura (1 min)
"Até agora todo código repete tudo do zero. Hoje aprendemos a empacotar lógica numa 'caixa com nome' e reutilizar ela quantas vezes quisermos."

## Blocos da aula

1. **(5 min)** Por que funções existem — motivar com o exemplo de calcular média de 3 turmas sem função (copiar/colar) vs com função.
2. **(7 min)** As 3 formas de escrever função (declaration, expression, arrow) — mostrar o hoisting ao vivo (chamar a function declaration antes de declarar, funciona; fazer o mesmo com arrow function, quebra).
3. **(4 min)** Parâmetros com valor padrão e rest parameters — exemplo do `somarTodos(...numeros)`.
4. **(6 min)** Escopo global/função/bloco — provocar o erro `ReferenceError` ao vivo, acessando uma variável fora do escopo dela.
5. **(10 min)** Closures — construir o `criarContador()` ao vivo, chamando `contar()` várias vezes e mostrando que o estado "persiste". É o ponto mais denso da aula — ir devagar.
6. **(8 min)** Recursão — `fatorial()`, com teste de mesa da pilha de chamadas no quadro (fatorial(5) chama fatorial(4) chama fatorial(3)...). Mostrar o erro de stack overflow removendo o caso base de propósito.
7. **(6 min)** Funções como valores / higher-order functions — `processar(numero, operacao)`, passando `dobro` e `triplo`.
8. **(3 min)** Funções puras (preview) — plantar a semente para o curso de Engenharia de Software (Clean Code e Boas Práticas).

## Atividade prática em aula
Pedir para o aluno prever, antes de rodar, quantas vezes uma função recursiva vai chamar a si mesma para `fatorial(4)`, escrevendo a "árvore de chamadas" no papel.

## Encerramento
Avisar que funções puras + closures vão aparecer de novo, com mais força, no módulo 07 (POO) e no curso de Engenharia de Software (Padrões de Projeto) — o que parece "só um truque" hoje é a base de padrões inteiros de arquitetura mais pra frente.

## Pontos de atenção para gravação
- Closures é historicamente o ponto onde iniciantes travam — vale desenhar "caixinhas de memória" no quadro, mostrando visualmente que a variável `contador` continua viva.
- Provocar o stack overflow da recursão sem caso base — o erro no terminal é uma boa ilustração visual do "por que o caso base é obrigatório".
