// Exemplo 2 — Lista dinâmica e event delegation
// Abra index.html no navegador para ver funcionando.

const campoTarefa = document.querySelector("#campo-tarefa");
const botaoAdicionar = document.querySelector("#botao-adicionar");
const listaTarefas = document.querySelector("#lista-tarefas");

function adicionarTarefa() {
  const texto = campoTarefa.value.trim();
  if (!texto) return;

  const item = document.createElement("li");
  item.textContent = texto;

  const botaoRemover = document.createElement("button");
  botaoRemover.textContent = "Remover";
  botaoRemover.classList.add("botao-remover");

  item.appendChild(botaoRemover);
  listaTarefas.appendChild(item);

  campoTarefa.value = "";
}

botaoAdicionar.addEventListener("click", adicionarTarefa);

// Permite adicionar apertando Enter também
campoTarefa.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") adicionarTarefa();
});

// EVENT DELEGATION: um único listener na lista (pai), em vez de um por botão.
// Funciona até para itens adicionados DEPOIS deste listener ser criado.
listaTarefas.addEventListener("click", function (evento) {
  if (evento.target.classList.contains("botao-remover")) {
    evento.target.closest("li").remove();
  }
});
