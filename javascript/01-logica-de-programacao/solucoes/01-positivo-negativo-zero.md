# Solução 01 — Positivo, negativo ou zero

## Raciocínio

O caso "zero" é especial: não é nem positivo nem negativo. Se eu testar só "SE número > 0", sobra positivo de um lado e "negativo ou zero" do outro — preciso de uma segunda decisão para separar esses dois casos. É o mesmo padrão do exemplo do maior de dois números.

## Pseudocódigo

```
INÍCIO
  LER número
  SE número > 0 ENTÃO
    ESCREVER "positivo"
  SENÃO
    SE número < 0 ENTÃO
      ESCREVER "negativo"
    SENÃO
      ESCREVER "zero"
    FIM SE
  FIM SE
FIM
```

## Teste de mesa

| número | número > 0? | número < 0? | saída |
|---|---|---|---|
| 5 | sim | - | positivo |
| -3 | não | sim | negativo |
| 0 | não | não | zero |

## Prévia em código (sem cobrar entendimento total ainda)

```js
const numero = -3;

if (numero > 0) {
  console.log("positivo");
} else if (numero < 0) {
  console.log("negativo");
} else {
  console.log("zero");
}
```
