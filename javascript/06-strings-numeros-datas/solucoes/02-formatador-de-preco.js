// Solução 02 — Formatador de preço

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

console.log(formatarPreco(1234.5)); // "R$ 1.234,50"
console.log(formatarPreco(5));      // "R$ 5,00"
console.log(formatarPreco(0));      // "R$ 0,00"

// Reflexão: "R$" + valor.toFixed(2) NÃO adiciona o separador de milhar
// (ponto a cada 3 dígitos) nem troca o ponto decimal por vírgula — para
// 1234567.89 ele daria "R$1234567.89", enquanto toLocaleString entrega
// "R$ 1.234.567,89" automaticamente, já seguindo a convenção brasileira.
// Montar isso "na mão" (separador de milhar, vírgula decimal, símbolo da
// moeda) exigiria bastante código para reinventar o que o navegador/Node já
// resolve de forma confiável e testada.
