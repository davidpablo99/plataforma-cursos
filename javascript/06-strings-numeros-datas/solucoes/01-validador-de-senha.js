// Solução 01 — Validador de senha
//
// Raciocínio: quebramos a regra em duas condições independentes (tamanho e
// presença de número) e combinamos com &&, igual fizemos no módulo 02 com o
// validador de acesso. Para achar um número dentro da string, usamos uma
// expressão regular simples — /[0-9]/ significa "algum caractere entre 0 e
// 9", e .test() retorna true/false se encontrar.

function senhaEhValida(senha) {
  const tamanhoValido = senha.length >= 8;
  const temNumero = /[0-9]/.test(senha);
  return tamanhoValido && temNumero;
}

console.log(senhaEhValida("abc123de")); // true
console.log(senhaEhValida("abcdefgh")); // false
console.log(senhaEhValida("ab1"));      // false
