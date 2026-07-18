# Exercício 02 — Herança: formas geométricas 🟡

## Enunciado

Crie uma classe base `FormaGeometrica` com um método `area()` que retorna `0` (valor padrão, para ser sobrescrito). Depois crie duas subclasses:

- `Retangulo extends FormaGeometrica`, recebendo `largura` e `altura` no constructor, sobrescrevendo `area()` para retornar `largura * altura`.
- `Circulo extends FormaGeometrica`, recebendo `raio`, sobrescrevendo `area()` para retornar `Math.PI * raio ** 2`.

Crie um array com uma instância de cada forma e, usando `.forEach()` (módulo 05), imprima a área de cada uma.

## Saída esperada (aproximada)

```
Retangulo: área = 50
Circulo: área = 78.53981633974483
```
