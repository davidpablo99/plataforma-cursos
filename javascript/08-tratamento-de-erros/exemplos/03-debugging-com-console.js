// Exemplo 3 — Ferramentas de debugging além do console.log

console.table([
  { nome: "Ana", idade: 25 },
  { nome: "Beto", idade: 30 },
]);

console.error("isso aparece destacado como erro");
console.warn("isso aparece destacado como aviso");

console.time("processamento");
let total = 0;
for (let i = 0; i < 1_000_000; i++) {
  total += i;
}
console.timeEnd("processamento"); // imprime quanto tempo o bloco acima levou

// A instrução "debugger" pausa a execução se um debugger estiver conectado
// (VS Code, ou rodando "node --inspect-brk 03-debugging-com-console.js"
// e abrindo chrome://inspect no navegador). Sem debugger conectado, ela é
// simplesmente ignorada.
function calcularTotal(itens) {
  let acumulado = 0;
  for (const item of itens) {
    debugger;
    acumulado += item.preco;
  }
  return acumulado;
}

console.log(calcularTotal([{ preco: 10 }, { preco: 20 }])); // 30

// Rode com: node 03-debugging-com-console.js
