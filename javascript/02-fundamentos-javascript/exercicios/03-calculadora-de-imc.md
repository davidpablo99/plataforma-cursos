# Exercício 03 — Calculadora de IMC 🟡

## Enunciado

Crie variáveis `peso` (em kg) e `altura` (em metros) e calcule o **Índice de Massa Corporal**:

```
IMC = peso / (altura * altura)
```

Imprima o resultado com uma casa decimal usando o método `.toFixed(1)` (ex: `imc.toFixed(1)`), no formato: `"Seu IMC é 23.4"`.

## Casos para testar

| Peso | Altura | IMC esperado (aprox.) |
|---|---|---|
| 70 | 1.75 | 22.9 |
| 90 | 1.80 | 27.8 |

## Dica

`.toFixed(1)` retorna uma **string**, não um number — isso é intencional para não perder o zero à direita (ex: 23.0). Use template string para juntar com o texto.
