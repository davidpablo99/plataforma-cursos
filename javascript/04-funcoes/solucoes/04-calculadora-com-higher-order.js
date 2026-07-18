// Solução 04 — Calculadora com higher-order function
//
// Raciocínio: em vez de um "if/else if" gigante comparando o símbolo com cada
// operador possível, guardamos a relação "símbolo -> função" dentro de um
// objeto. Isso troca uma cadeia de decisões por uma busca direta (mais fácil
// de estender: para adicionar "%", basta adicionar uma linha no objeto, sem
// tocar na lógica da calculadora). Essa técnica reaparece no curso de Engenharia de Software (Padrões de Projeto)
// (padrão Strategy).

function calcular(a, b, operacao) {
  return operacao(a, b);
}

const somar = (a, b) => a + b;
const subtrair = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => a / b;

const operacoes = {
  "+": somar,
  "-": subtrair,
  "*": multiplicar,
  "/": dividir,
};

function calculadora(a, b, simbolo) {
  const operacaoEscolhida = operacoes[simbolo];
  return calcular(a, b, operacaoEscolhida);
}

console.log(calculadora(10, 5, "+")); // 15
console.log(calculadora(10, 5, "-")); // 5
console.log(calculadora(10, 5, "*")); // 50
console.log(calculadora(10, 5, "/")); // 2
