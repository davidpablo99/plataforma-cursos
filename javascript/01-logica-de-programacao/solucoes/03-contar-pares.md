# Solução 03 — Contar números pares

## Raciocínio

Preciso de uma variável "contador" que começa em zero (igual ao "total" do exemplo da soma) e que aumenta em 1 toda vez que, durante a repetição, o número da vez for par. Isso é o padrão de "acumulador condicional" — muito comum em processamento de listas (vai reaparecer com força no módulo 05, com `.filter()`).

## Pseudocódigo

```
INÍCIO
  LER N
  contador ← 0
  PARA cada número de 1 até N FAÇA
    SE número dividido por 2 tiver resto 0 ENTÃO
      contador ← contador + 1
    FIM SE
  FIM PARA
  ESCREVER contador
FIM
```

## Teste de mesa (N=7)

| número | é par? | contador |
|---|---|---|
| início | - | 0 |
| 1 | não | 0 |
| 2 | sim | 1 |
| 3 | não | 1 |
| 4 | sim | 2 |
| 5 | não | 2 |
| 6 | sim | 3 |
| 7 | não | 3 |
| fim | - | resultado: 3 ✅ |

## Prévia em código

```js
const n = 7;
let contador = 0;

for (let numero = 1; numero <= n; numero++) {
  if (numero % 2 === 0) {
    contador = contador + 1;
  }
}

console.log(contador); // 3
```
