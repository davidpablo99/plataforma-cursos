# Solução 05 — Tabuada

## Raciocínio (parte 1)

Preciso repetir uma ação (multiplicar N pelo contador e imprimir) para cada valor de 1 até 10. É a mesma estrutura de repetição do exemplo da soma (`exemplos/02-soma-1-ate-n.js`), só que em vez de acumular um total, eu imprimo em cada passo.

## Pseudocódigo (parte 1)

```
INÍCIO
  LER N
  PARA cada contador de 1 até 10 FAÇA
    ESCREVER N + " x " + contador + " = " + (N * contador)
  FIM PARA
FIM
```

## Raciocínio (desafio extra)

Para repetir esse processo inteiro para N=1, depois N=2, ..., até N=10, eu coloco a repetição de cima **dentro** de uma repetição de fora que varia o próprio N. Para cada valor de "fora", toda a repetição de "dentro" roda do zero — por isso N=3 e contador=1..10 dá 10 linhas, e repetir isso para N=1..10 dá 100 linhas ao todo (10 × 10).

## Pseudocódigo (desafio extra)

```
INÍCIO
  PARA cada N de 1 até 10 FAÇA
    PARA cada contador de 1 até 10 FAÇA
      ESCREVER N + " x " + contador + " = " + (N * contador)
    FIM PARA
  FIM PARA
FIM
```

## Prévia em código

```js
// Parte 1
const n = 3;
for (let contador = 1; contador <= 10; contador++) {
  console.log(`${n} x ${contador} = ${n * contador}`);
}

// Desafio extra — laço aninhado
for (let n2 = 1; n2 <= 10; n2++) {
  for (let contador = 1; contador <= 10; contador++) {
    console.log(`${n2} x ${contador} = ${n2 * contador}`);
  }
}
```

## Ponto de atenção para a aula

Esse é o primeiro contato do aluno com **laço aninhado** — vale desenhar no quadro as "duas engrenagens" (uma girando 10 vezes para cada volta da outra) antes de mostrar o código.
