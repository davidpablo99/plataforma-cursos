// Solução 01 — Funções básicas
//
// Raciocínio: cada função faz UMA coisa só e devolve o resultado com return,
// em vez de já imprimir dentro dela — isso deixa a função reutilizável em
// outros contextos (ex: usar o resultado de ehPar em outra conta), não só
// para imprimir na tela. Quem decide o que fazer com o resultado é quem chama.

function ehPar(numero) {
  return numero % 2 === 0;
}

function saudacao(nome = "visitante") {
  return `Olá, ${nome}!`;
}

function calcularAreaRetangulo(largura, altura) {
  return largura * altura;
}

console.log(ehPar(4));  // true
console.log(ehPar(7));  // false
console.log(saudacao());          // "Olá, visitante!"
console.log(saudacao("Marcos"));  // "Olá, Marcos!"
console.log(calcularAreaRetangulo(5, 3)); // 15
