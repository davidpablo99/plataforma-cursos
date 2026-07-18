# Solução 02 — Maior de três números

## Raciocínio

A armadilha comum é tentar comparar os três de uma vez. O jeito mais simples é resolver em duas etapas: primeiro descubro o maior entre A e B (chamo esse resultado de "maiorParcial"), depois comparo esse resultado com C. Isso reduz um problema de 3 elementos para dois problemas de 2 elementos — uma técnica que vamos usar bastante (dividir para conquistar, revisitado no curso de Ciência da Computação (Algoritmos e Complexidade)).

## Pseudocódigo

```
INÍCIO
  LER A, B, C
  SE A == B E B == C ENTÃO
    ESCREVER "todos são iguais"
  SENÃO
    SE A >= B ENTÃO
      maiorParcial ← A
      nomeParcial ← "A"
    SENÃO
      maiorParcial ← B
      nomeParcial ← "B"
    FIM SE

    SE C > maiorParcial ENTÃO
      ESCREVER "C é o maior"
    SENÃO
      ESCREVER nomeParcial + " é o maior"
    FIM SE
  FIM SE
FIM
```

## Teste de mesa (A=1, B=9, C=4)

| passo | condição | resultado |
|---|---|---|
| A==B e B==C? | não | segue fluxo normal |
| A >= B? (1 >= 9) | não | maiorParcial=B(9), nomeParcial="B" |
| C > maiorParcial? (4 > 9) | não | saída: "B é o maior" ✅ |

## Prévia em código

```js
const a = 1, b = 9, c = 4;

if (a === b && b === c) {
  console.log("todos são iguais");
} else {
  let maiorParcial = a >= b ? a : b;
  let nomeParcial = a >= b ? "A" : "B";

  if (c > maiorParcial) {
    console.log("C é o maior");
  } else {
    console.log(`${nomeParcial} é o maior`);
  }
}
```
