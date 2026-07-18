// Solução 01 — Criando sua primeira Promise
//
// Raciocínio: "esperar" não recebe nenhum dado útil para resolver — ela só
// precisa "avisar" que o tempo passou. Por isso chamamos resolve() sem
// argumento. Essa função é a base de qualquer código que precise simular
// atraso (testes, demonstrações, retry com espera entre tentativas).

function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

console.log("Início");
esperar(1000).then(() => {
  console.log("Depois de 1 segundo");
});
