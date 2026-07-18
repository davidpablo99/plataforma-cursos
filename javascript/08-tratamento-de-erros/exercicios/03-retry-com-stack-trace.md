# Exercício 03 — Investigando um bug com stack trace 🔴

## Enunciado

O código abaixo tem um bug que faz o programa quebrar. Rode, leia a stack trace impressa no terminal, identifique a linha exata do problema e corrija.

```js
function calcularMedia(notas) {
  const soma = notas.reduce((acc, nota) => acc + nota, 0);
  return soma / notas.length;
}

function exibirRelatorio(aluno) {
  const media = calcularMedia(aluno.notas);
  console.log(`${aluno.nome}: média ${media.toFixed(1)}`);
}

const alunos = [
  { nome: "Ana", notas: [8, 9, 7] },
  { nome: "Beto" }, // <- esqueceram de colocar "notas" aqui
];

for (const aluno of alunos) {
  exibirRelatorio(aluno);
}
```

## Perguntas

1. Qual é o tipo do erro (`TypeError`? `RangeError`?) e por quê?
2. Qual linha da stack trace mostra onde o erro **de fato** aconteceu, e qual mostra quem **chamou** a função que quebrou?
3. Corrija o código para que, quando um aluno não tiver `notas`, o relatório mostre `"Beto: sem notas cadastradas"` em vez de quebrar.
