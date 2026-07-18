// Solução 02 — Filtro de lista em tempo real
//
// Raciocínio: em vez de reconstruir a lista a cada tecla digitada, apenas
// escondemos/mostramos os itens já existentes — mais simples e mais barato
// (retomado no curso de Engenharia de Software (Performance e Otimização), performance, como princípio de "mexer o mínimo
// necessário no DOM"). Comparamos tudo em minúsculo para a busca não ser
// sensível a maiúsculo/minúsculo.

const campoBusca = document.querySelector("#campo-busca");
const itens = document.querySelectorAll("#lista-frutas li");

campoBusca.addEventListener("input", function () {
  const termo = campoBusca.value.trim().toLowerCase();

  itens.forEach((item) => {
    const texto = item.textContent.toLowerCase();
    const combina = texto.includes(termo);
    item.style.display = combina ? "list-item" : "none";
  });
});
