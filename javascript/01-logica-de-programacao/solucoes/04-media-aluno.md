# Solução 04 — Média do aluno

## Raciocínio

Este problema tem duas partes independentes: (1) calcular um número (a média) e (2) decidir uma categoria a partir desse número. Resolver as duas partes separadamente deixa o pseudocódigo mais fácil de ler e de testar — é um princípio que vai voltar com força no módulo de funções (04) e, mais adiante, no curso de Engenharia de Software (Arquitetura de Software): **cada parte do algoritmo deveria fazer uma coisa só**.

## Pseudocódigo

```
INÍCIO
  LER nota1, nota2, nota3
  media ← (nota1 + nota2 + nota3) / 3

  SE media >= 7 ENTÃO
    ESCREVER "aprovado"
  SENÃO
    SE media >= 5 ENTÃO
      ESCREVER "recuperação"
    SENÃO
      ESCREVER "reprovado"
    FIM SE
  FIM SE
FIM
```

## Teste de mesa (5, 6, 5)

| passo | valor |
|---|---|
| media | (5+6+5)/3 = 5.33 |
| media >= 7? | não |
| media >= 5? | sim → "recuperação" ✅ |

## Prévia em código

```js
const nota1 = 5, nota2 = 6, nota3 = 5;
const media = (nota1 + nota2 + nota3) / 3;

if (media >= 7) {
  console.log("aprovado");
} else if (media >= 5) {
  console.log("recuperação");
} else {
  console.log("reprovado");
}
```
