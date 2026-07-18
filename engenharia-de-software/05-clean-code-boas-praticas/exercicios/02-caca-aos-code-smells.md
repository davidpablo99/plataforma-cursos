# Exercício 02 — Caça aos code smells 🔴

## Enunciado

Aponte pelo menos 4 code smells (teoria.md, seção 7) no trecho abaixo e reescreva-o corrigindo todos eles.

```js
function process(u, s, x, y, z) {
  // status 1 = ativo, 2 = pendente, 3 = bloqueado
  if (s === 1) {
    if (u.tipo === 1) {
      return x * 0.9;
    } else if (u.tipo === 2) {
      return x * 0.8;
    } else {
      return x;
    }
  } else if (s === 3) {
    return 0;
  } else {
    return x * 0.95;
  }
}
```

## Dica

Procure por: números/strings mágicos, parâmetros não utilizados (`y` e `z` nunca aparecem no corpo da função — isso também é um code smell, "parâmetro morto"), nomes genéricos (`u`, `s`, `x`), e um comentário que só existe porque os números não são autoexplicativos (o próprio comentário é uma pista de que deveriam virar constantes nomeadas).
