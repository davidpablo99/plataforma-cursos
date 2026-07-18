// Exemplo 2 — Debounce e throttle
// Abra index.html no navegador para ver funcionando.

function debounce(funcao, atraso) {
  let temporizador;
  return function (...args) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcao(...args), atraso);
  };
}

function throttle(funcao, intervalo) {
  let podeExecutar = true;
  return function (...args) {
    if (!podeExecutar) return;
    funcao(...args);
    podeExecutar = false;
    setTimeout(() => { podeExecutar = true; }, intervalo);
  };
}

const campoBusca = document.querySelector("#campo-busca");
const resultado = document.querySelector("#resultado");

const buscarComDebounce = debounce((termo) => {
  resultado.textContent = `Buscando por: "${termo}" (rodou 300ms depois da última tecla)`;
  console.log("busca disparada:", termo);
}, 300);

campoBusca.addEventListener("input", (evento) => {
  buscarComDebounce(evento.target.value);
});

// Throttle aplicado ao scroll da página inteira
window.addEventListener(
  "scroll",
  throttle(() => {
    console.log("posição do scroll:", window.scrollY, "(no máximo 1x a cada 200ms)");
  }, 200)
);
