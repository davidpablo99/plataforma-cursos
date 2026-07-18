// Exemplo 2 — CommonJS: padrão histórico do Node (require/module.exports)

function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

module.exports = { somar, subtrair };
