// Solução 02 — Debounce aplicado ao filtro de lista
//
// Raciocínio: "debounceFiltro" é criado UMA ÚNICA VEZ, fora do listener —
// se fosse criado dentro do listener (chamando debounce(...) a cada tecla),
// cada chamada geraria um NOVO temporizador independente, e o debounce nunca
// conseguiria "cancelar" a chamada anterior (o clearTimeout dentro de
// debounce só funciona porque a variável "temporizador" é compartilhada
// entre as chamadas, graças à closure).

function debounce(funcao, atraso) {
  let temporizador;
  return function (...args) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcao(...args), atraso);
  };
}

const campoBusca = document.querySelector("#campo-busca");
const itens = document.querySelectorAll("#lista-frutas li");

function filtrarLista(termo) {
  console.count("filtragens executadas");
  const termoNormalizado = termo.trim().toLowerCase();
  itens.forEach((item) => {
    const combina = item.textContent.toLowerCase().includes(termoNormalizado);
    item.style.display = combina ? "list-item" : "none";
  });
}

const filtrarComDebounce = debounce(filtrarLista, 300); // criado UMA vez, fora do listener

campoBusca.addEventListener("input", (evento) => {
  filtrarComDebounce(evento.target.value);
});
