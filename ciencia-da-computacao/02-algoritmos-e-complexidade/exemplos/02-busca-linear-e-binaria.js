// Exemplo 2 — Busca linear (O(n)) e busca binária (O(log n))

function buscaLinear(array, alvo) {
  let comparacoes = 0;
  for (let i = 0; i < array.length; i++) {
    comparacoes++;
    if (array[i] === alvo) {
      console.log(`buscaLinear encontrou em ${comparacoes} comparações`);
      return i;
    }
  }
  console.log(`buscaLinear NÃO encontrou, após ${comparacoes} comparações`);
  return -1;
}

function buscaBinaria(arrayOrdenado, alvo) {
  let inicio = 0;
  let fim = arrayOrdenado.length - 1;
  let comparacoes = 0;

  while (inicio <= fim) {
    comparacoes++;
    const meio = Math.floor((inicio + fim) / 2);

    if (arrayOrdenado[meio] === alvo) {
      console.log(`buscaBinaria encontrou em ${comparacoes} comparações`);
      return meio;
    }
    if (arrayOrdenado[meio] < alvo) {
      inicio = meio + 1;
    } else {
      fim = meio - 1;
    }
  }

  console.log(`buscaBinaria NÃO encontrou, após ${comparacoes} comparações`);
  return -1;
}

const arrayOrdenado = Array.from({ length: 1_000_000 }, (_, i) => i);

buscaLinear(arrayOrdenado, 999999);   // pior caso: ~1.000.000 comparações
buscaBinaria(arrayOrdenado, 999999);  // pior caso: ~20 comparações

// Rode com: node 02-busca-linear-e-binaria.js
