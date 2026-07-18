// Exemplo 3 — DocumentFragment: agrupando mudanças no DOM
// Abra index.html no navegador para ver funcionando.

const lista = document.querySelector("#lista");

function inserirLento(quantidade) {
  lista.innerHTML = "";
  console.time("inserirLento");
  for (let i = 0; i < quantidade; i++) {
    const li = document.createElement("li");
    li.textContent = `Item ${i}`;
    lista.appendChild(li); // mexe no DOM real a cada iteração
  }
  console.timeEnd("inserirLento");
}

function inserirRapido(quantidade) {
  lista.innerHTML = "";
  console.time("inserirRapido");
  const fragmento = document.createDocumentFragment();
  for (let i = 0; i < quantidade; i++) {
    const li = document.createElement("li");
    li.textContent = `Item ${i}`;
    fragmento.appendChild(li); // fora da árvore real, "de graça"
  }
  lista.appendChild(fragmento); // uma única mudança real no DOM
  console.timeEnd("inserirRapido");
}

document.querySelector("#botao-lento").addEventListener("click", () => inserirLento(2000));
document.querySelector("#botao-rapido").addEventListener("click", () => inserirRapido(2000));

// Compare os tempos impressos no console (F12) entre os dois botões.
