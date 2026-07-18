# Roteiro de aula — Módulo 01: Estruturas de dados avançadas

**Duração estimada:** 65–80 min

## Gancho de abertura (1 min)
"Array e objeto resolvem 90% do que você vai precisar. Hoje vemos o outro lado: estruturas especializadas que aparecem em entrevistas técnicas e em problemas específicos de performance."

## Blocos da aula

1. **(6 min)** `Map` — diferenças práticas em relação a objeto literal (chaves não-string, ordem, `.size`).
2. **(6 min)** `Set` — construir o "remover duplicados" ao vivo, comparando com a versão manual usando `filter`+`indexOf`.
3. **(10 min)** Pilha (Stack) — construir a classe ao vivo, conectar com o "call stack" do módulo 09 (assincronismo) e com o botão "voltar" do navegador.
4. **(8 min)** Fila (Queue) — construir a classe, comparar `push/pop` (pilha) com `push/shift` (fila).
5. **(10 min)** Lista ligada — construir `No` e `ListaLigada`, desenhando no quadro a "corrente" de nós se formando.
6. **(10 min)** Árvore — construir `NoArvore`, desenhar a árvore no quadro, percorrer com recursão (reconectar com módulo 04).

## Atividade prática em aula
Pedir para o aluno implementar um "histórico de navegação" usando a classe `Pilha`: cada `visitar(url)` empilha uma URL, e `voltar()` desempilha e mostra a URL anterior.

## Encerramento
Avisar que essas estruturas (principalmente árvore e a ideia de percorrer recursivamente) são pré-requisito direto do módulo 02 deste curso (Algoritmos e Complexidade), que vem em seguida.

## Pontos de atenção para gravação
- Desenhar cada estrutura no quadro (pilha como torre de pratos, fila como fila de banco, árvore como árvore genealógica) — a analogia visual fixa mais que só código.
- Não é necessário decorar a implementação de ListaLigada de cor — o objetivo é entender o CONCEITO, já que na prática arrays do JS cobrem a maioria dos casos.
