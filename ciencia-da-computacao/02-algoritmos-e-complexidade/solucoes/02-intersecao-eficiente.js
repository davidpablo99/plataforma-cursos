// Solução 02 — Interseção eficiente de arrays
//
// Raciocínio: ".includes()" dentro de um ".filter()" é a mesma armadilha do
// exercício 01 (O(n²), aqui O(n×m)) — para CADA item de A, percorremos B
// inteiro procurando. Transformando B em um Set uma única vez ANTES do
// loop, a checagem "esse item existe no set?" vira O(1), e o custo total
// cai para O(n+m): uma passada para construir o Set, outra para filtrar A.

function interseccaoLenta(arrayA, arrayB) {
  return arrayA.filter((item) => arrayB.includes(item));
}

function interseccaoRapida(arrayA, arrayB) {
  const conjuntoB = new Set(arrayB);
  const resultado = arrayA.filter((item) => conjuntoB.has(item));
  return [...new Set(resultado)]; // remove duplicados do resultado também
}

console.log(interseccaoRapida([1, 2, 3, 4], [3, 4, 5, 6])); // [3, 4]

const arrayGrandeA = Array.from({ length: 10000 }, (_, i) => i);
const arrayGrandeB = Array.from({ length: 10000 }, (_, i) => i + 5000);

console.time("interseccaoLenta");
interseccaoLenta(arrayGrandeA, arrayGrandeB);
console.timeEnd("interseccaoLenta");

console.time("interseccaoRapida");
interseccaoRapida(arrayGrandeA, arrayGrandeB);
console.timeEnd("interseccaoRapida");
// A versão rápida deve ser ordens de magnitude mais veloz nesse tamanho de entrada.
