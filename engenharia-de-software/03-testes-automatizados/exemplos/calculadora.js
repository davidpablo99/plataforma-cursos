// Exemplo 1 — Código a ser testado: calculadora simples
export function somar(a, b) {
  return a + b;
}

export function dividir(a, b) {
  if (b === 0) throw new Error("Não é possível dividir por zero");
  return a / b;
}
