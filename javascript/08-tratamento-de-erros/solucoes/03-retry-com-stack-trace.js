// Solução 03 — Investigando um bug com stack trace
//
// Diagnóstico: o erro original é um TypeError, porque "aluno.notas" é
// undefined para o Beto, e ".reduce()" não existe em undefined ("Cannot
// read properties of undefined (reading 'reduce')"). A stack trace mostra
// primeiro a linha DENTRO de calcularMedia (onde o .reduce quebrou) e depois,
// abaixo, a linha em exibirRelatorio que CHAMOU calcularMedia — é assim que
// se lê "de onde quebrou" para "quem pediu para rodar aquilo".
//
// Correção: validamos na BORDA da função (antes de calcular), retornando um
// valor sinalizando "sem dados" em vez de deixar o erro estourar. Isso segue
// a mesma ideia do parseSeguro do exercício 01 — tratar o caso esperado de
// forma explícita, sem esconder bugs de lógica reais atrás de um try/catch
// genérico.

function calcularMedia(notas) {
  if (!notas || notas.length === 0) {
    return null; // sinaliza "sem dados" de forma explícita
  }
  const soma = notas.reduce((acc, nota) => acc + nota, 0);
  return soma / notas.length;
}

function exibirRelatorio(aluno) {
  const media = calcularMedia(aluno.notas);
  if (media === null) {
    console.log(`${aluno.nome}: sem notas cadastradas`);
    return;
  }
  console.log(`${aluno.nome}: média ${media.toFixed(1)}`);
}

const alunos = [
  { nome: "Ana", notas: [8, 9, 7] },
  { nome: "Beto" },
];

for (const aluno of alunos) {
  exibirRelatorio(aluno);
}
// Ana: média 8.0
// Beto: sem notas cadastradas
