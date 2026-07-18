# Exercício 03 — Atualização imutável 🟡

## Enunciado

Dado o objeto:

```js
const usuario = {
  nome: "Beatriz",
  idade: 28,
  endereco: { cidade: "Recife", estado: "PE" },
};
```

1. Crie `usuarioAniversario`, uma **cópia** de `usuario` com `idade` somada em 1, **sem alterar o objeto original**.
2. Explique (em comentário) por que `usuario.endereco === usuarioAniversario.endereco` continua `true` mesmo depois do spread — ou seja, por que os dois objetos ainda compartilham o mesmo endereço.

## Saída esperada

```
usuario.idade continua 28
usuarioAniversario.idade é 29
usuario.endereco === usuarioAniversario.endereco -> true (motivo no comentário)
```
