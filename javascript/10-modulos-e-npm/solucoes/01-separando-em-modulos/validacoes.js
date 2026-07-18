// Solução 01 — módulo de validações
export function senhaEhValida(senha) {
  const tamanhoValido = senha.length >= 8;
  const temNumero = /[0-9]/.test(senha);
  return tamanhoValido && temNumero;
}
