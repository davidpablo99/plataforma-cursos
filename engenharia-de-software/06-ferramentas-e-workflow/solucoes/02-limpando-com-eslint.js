// Solução 02 — Código corrigido, sem nenhum apontamento do ESLint
//
// Cada correção resolve um dos avisos: var -> const/let (no-var), variável
// que nunca muda usando let -> const (prefer-const), == -> === (eqeqeq), e a
// variável "naoUsada" foi removida por completo (no-unused-vars) — já que
// ela não tinha propósito nenhum no código, a correção certa é excluir, não
// só "usar ela em algum lugar" artificialmente.

const nome = "Ana";
const idade = 25;

function verificar(valor) {
  if (valor === "10") {
    console.log("é dez");
  }
}

verificar(idade);
console.log(nome);
