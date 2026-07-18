// Solução 01 — Refatorando nomes e guard clauses
//
// Raciocínio: primeiro, cada abreviação vira uma palavra completa (p ->
// pedido, qtd -> quantidade, prc -> preco, t -> total, desc -> percentualDesconto),
// eliminando a necessidade de "decodificar" o nome mentalmente. Depois, os
// "if" aninhados viram guard clauses que retornam null cedo, deixando o
// caminho "feliz" (cálculo do total) sem nenhum aninhamento. Por fim, o
// cálculo de desconto vira sua própria função, a mesma técnica do teoria.md
// (aplicarDesconto), reutilizável em outros contextos.

function aplicarDesconto(valor, percentualDesconto) {
  if (!percentualDesconto) return valor;
  return valor - (valor * percentualDesconto) / 100;
}

function calcularTotalPedido(pedido) {
  if (!pedido) return null;
  if (pedido.quantidade <= 0) return null;
  if (pedido.preco <= 0) return null;

  const totalSemDesconto = pedido.quantidade * pedido.preco;
  return aplicarDesconto(totalSemDesconto, pedido.percentualDesconto);
}

// Confirmando que o comportamento não mudou:
console.log(calcularTotalPedido({ quantidade: 3, preco: 10, percentualDesconto: 10 })); // 27
console.log(calcularTotalPedido({ quantidade: 0, preco: 10 })); // null
console.log(calcularTotalPedido(null)); // null
