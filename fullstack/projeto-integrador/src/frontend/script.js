// Front-end do Gerenciador de Tarefas — consome a API do backend (módulo 09/16),
// renderiza com DocumentFragment (curso de Engenharia de Software (Performance e Otimização)), filtra com debounce (curso de Engenharia de Software (Performance e Otimização))
// e usa event delegation para os botões de cada item (módulo 11).

const API_URL = "http://localhost:3000";

const formNovaTarefa = document.querySelector("#form-nova-tarefa");
const campoTitulo = document.querySelector("#campo-titulo");
const campoCategoria = document.querySelector("#campo-categoria");
const campoPrioridade = document.querySelector("#campo-prioridade");
const campoBusca = document.querySelector("#campo-busca");
const filtroCategoria = document.querySelector("#filtro-categoria");
const filtroStatus = document.querySelector("#filtro-status");
const listaTarefas = document.querySelector("#lista-tarefas");
const mensagem = document.querySelector("#mensagem");

function debounce(funcao, atraso) {
  let temporizador;
  return function (...args) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcao(...args), atraso);
  };
}

function mostrarErro(texto) {
  mensagem.textContent = texto;
  setTimeout(() => { mensagem.textContent = ""; }, 4000);
}

async function buscarTarefas() {
  const params = new URLSearchParams();
  if (filtroCategoria.value) params.set("categoria", filtroCategoria.value);
  if (filtroStatus.value === "concluida") params.set("concluida", "true");
  if (filtroStatus.value === "pendente") params.set("concluida", "false");

  const resposta = await fetch(`${API_URL}/tarefas?${params.toString()}`);
  if (!resposta.ok) throw new Error("Falha ao buscar tarefas");

  let tarefas = await resposta.json();

  const termoBusca = campoBusca.value.trim().toLowerCase();
  if (termoBusca) {
    tarefas = tarefas.filter((t) => t.titulo.toLowerCase().includes(termoBusca));
  }

  return tarefas;
}

function criarItemTarefa(tarefa) {
  const li = document.createElement("li");
  li.classList.add(`prioridade-${tarefa.prioridade}`);
  if (tarefa.concluida) li.classList.add("tarefa-concluida");
  li.dataset.id = tarefa.id;

  const spanTitulo = document.createElement("span");
  spanTitulo.classList.add("titulo");
  spanTitulo.textContent = `${tarefa.titulo} (${tarefa.categoria})`;

  const botoes = document.createElement("span");

  if (!tarefa.concluida) {
    const botaoConcluir = document.createElement("button");
    botaoConcluir.textContent = "Concluir";
    botaoConcluir.classList.add("botao-concluir");
    botoes.appendChild(botaoConcluir);
  }

  const botaoRemover = document.createElement("button");
  botaoRemover.textContent = "Remover";
  botaoRemover.classList.add("botao-remover");
  botoes.appendChild(botaoRemover);

  li.appendChild(spanTitulo);
  li.appendChild(botoes);
  return li;
}

async function renderizarLista() {
  try {
    const tarefas = await buscarTarefas();

    // DocumentFragment: monta tudo em memória, mexe no DOM real uma única vez (curso de Engenharia de Software (Performance e Otimização))
    const fragmento = document.createDocumentFragment();
    tarefas.forEach((tarefa) => fragmento.appendChild(criarItemTarefa(tarefa)));

    listaTarefas.innerHTML = "";
    listaTarefas.appendChild(fragmento);
  } catch (erro) {
    mostrarErro(erro.message);
  }
}

formNovaTarefa.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  try {
    const resposta = await fetch(`${API_URL}/tarefas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo: campoTitulo.value,
        categoria: campoCategoria.value,
        prioridade: campoPrioridade.value,
      }),
    });

    if (!resposta.ok) {
      const erro = await resposta.json();
      throw new Error(erro.erro || "Não foi possível criar a tarefa");
    }

    campoTitulo.value = "";
    await renderizarLista();
  } catch (erro) {
    mostrarErro(erro.message);
  }
});

// Event delegation: um único listener na lista, cobrindo itens renderizados dinamicamente
listaTarefas.addEventListener("click", async (evento) => {
  const item = evento.target.closest("li");
  if (!item) return;
  const id = item.dataset.id;

  try {
    if (evento.target.classList.contains("botao-concluir")) {
      const resposta = await fetch(`${API_URL}/tarefas/${id}/concluir`, { method: "PATCH" });
      if (!resposta.ok) throw new Error("Não foi possível concluir a tarefa");
      await renderizarLista();
    }

    if (evento.target.classList.contains("botao-remover")) {
      const resposta = await fetch(`${API_URL}/tarefas/${id}`, { method: "DELETE" });
      if (!resposta.ok && resposta.status !== 204) throw new Error("Não foi possível remover a tarefa");
      await renderizarLista();
    }
  } catch (erro) {
    mostrarErro(erro.message);
  }
});

const renderizarComDebounce = debounce(renderizarLista, 300);
campoBusca.addEventListener("input", renderizarComDebounce);
filtroCategoria.addEventListener("change", renderizarLista);
filtroStatus.addEventListener("change", renderizarLista);

renderizarLista();
