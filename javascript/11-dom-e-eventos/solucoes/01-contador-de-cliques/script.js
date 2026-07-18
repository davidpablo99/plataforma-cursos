// Solução 01 — Contador de cliques
//
// Raciocínio: "cliques" precisa "sobreviver" entre um clique e outro — por
// isso ela vive fora da função do listener, não dentro dela (se estivesse
// dentro, seria reiniciada a cada clique). É o mesmo princípio de closures
// visto no módulo 04 (criarContador).

const botao = document.querySelector("#botao");
const contador = document.querySelector("#contador");

let cliques = 0;

botao.addEventListener("click", function () {
  cliques++;
  contador.textContent = `Cliques: ${cliques}`;
});
