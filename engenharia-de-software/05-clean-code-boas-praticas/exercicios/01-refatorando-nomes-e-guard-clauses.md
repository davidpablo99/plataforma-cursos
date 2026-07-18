# Exercício 01 — Refatorando nomes e guard clauses 🟡

## Enunciado

Refatore a função abaixo aplicando: nomes melhores, guard clauses (para reduzir o aninhamento), e extraindo pelo menos uma sub-função com responsabilidade única.

```js
function proc(p) {
  if (p) {
    if (p.qtd > 0) {
      if (p.prc > 0) {
        let t = p.qtd * p.prc;
        if (p.desc) {
          t = t - (t * p.desc / 100);
        }
        return t;
      } else {
        return null;
      }
    } else {
      return null;
    }
  } else {
    return null;
  }
}
```

## Objetivo

O comportamento final deve ser idêntico (mesmos casos de entrada/saída) — só a legibilidade deve melhorar. Teste com `proc({ qtd: 3, prc: 10, desc: 10 })` (deve retornar 27) antes e depois da refatoração para confirmar que nada quebrou.
