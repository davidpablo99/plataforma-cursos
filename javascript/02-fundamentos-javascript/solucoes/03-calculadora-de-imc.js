// Solução 03 — Calculadora de IMC
//
// Raciocínio: a fórmula pede "altura ao quadrado" — em JS isso é altura * altura
// ou altura ** 2 (equivalente). O resultado bruto da divisão vem com várias casas
// decimais (ex: 22.857142...), por isso usamos toFixed(1) só na hora de exibir,
// sem alterar o valor original armazenado em "imc".

const peso = 70;
const altura = 1.75;

const imc = peso / (altura * altura);

console.log(`Seu IMC é ${imc.toFixed(1)}`);
// Saída: Seu IMC é 22.9
