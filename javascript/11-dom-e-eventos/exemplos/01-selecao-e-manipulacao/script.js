// Exemplo 1 — Seleção e manipulação do DOM
// Abra index.html no navegador (ex: com a extensão Live Server) para ver funcionando.

const titulo = document.querySelector("#titulo");
const paragrafo = document.querySelector(".texto");
const botao = document.querySelector("#botao-destaque");

console.log(titulo.textContent); // "Olá!"

// Alterando conteúdo
paragrafo.textContent = "Este parágrafo foi alterado via JavaScript.";

// Alterando estilo direto (funciona, mas classList é preferível — ver abaixo)
titulo.style.color = "darkblue";

// Reagindo a um clique, usando classList (forma recomendada)
botao.addEventListener("click", function () {
  titulo.classList.toggle("destaque");
});
