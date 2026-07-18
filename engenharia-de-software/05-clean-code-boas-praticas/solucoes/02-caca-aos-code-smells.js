// Solução 02 — Caça aos code smells
//
// Code smells encontrados:
// 1. Números mágicos: 1, 2, 3 para status, e 1, 2 para tipo de usuário —
//    sem as constantes nomeadas, ninguém decora o que cada número significa.
// 2. Parâmetros não utilizados: "y" e "z" nunca aparecem no corpo da função —
//    ou eram para ser usados e foi esquecido, ou não deveriam existir.
// 3. Nomes genéricos: "u", "s", "x" não comunicam intenção nenhuma.
// 4. Comentário "compensando" código pouco claro: o comentário sobre os
//    status é a prova de que os números deveriam virar constantes nomeadas
//    (se tivessem nome, o comentário seria desnecessário).

const STATUS_ATIVO = "ativo";
const STATUS_BLOQUEADO = "bloqueado";

const TIPO_USUARIO_PREMIUM = "premium";
const TIPO_USUARIO_PADRAO = "padrao";

function calcularDescontoPorTipo(tipoUsuario) {
  if (tipoUsuario === TIPO_USUARIO_PREMIUM) return 0.9;
  if (tipoUsuario === TIPO_USUARIO_PADRAO) return 0.8;
  return 1; // sem desconto
}

function calcularPrecoFinal(usuario, status, valorOriginal) {
  if (status === STATUS_BLOQUEADO) return 0;
  if (status !== STATUS_ATIVO) return valorOriginal * 0.95; // status "pendente" ou outro

  const fatorDesconto = calcularDescontoPorTipo(usuario.tipo);
  return valorOriginal * fatorDesconto;
}

console.log(calcularPrecoFinal({ tipo: TIPO_USUARIO_PREMIUM }, STATUS_ATIVO, 100)); // 90
console.log(calcularPrecoFinal({ tipo: TIPO_USUARIO_PADRAO }, STATUS_ATIVO, 100));  // 80
console.log(calcularPrecoFinal({}, STATUS_BLOQUEADO, 100));                         // 0
console.log(calcularPrecoFinal({}, "pendente", 100));                               // 95

// Note que "y" e "z" simplesmente desapareceram — eram parâmetros mortos,
// e removê-los deixa a assinatura da função honesta sobre o que ela usa.
