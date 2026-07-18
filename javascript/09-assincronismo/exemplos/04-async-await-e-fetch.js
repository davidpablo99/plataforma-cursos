// Exemplo 4 — async/await e fetch (requer Node 18+ ou navegador, fetch já é nativo)

function buscarUsuario(id) {
  return new Promise((resolve) => setTimeout(() => resolve({ id, nome: "Ana" }), 300));
}

function buscarPedidos(idUsuario) {
  return new Promise((resolve) => setTimeout(() => resolve([{ id: 100, item: "Notebook" }]), 300));
}

// A mesma cadeia do exemplo 03, agora com async/await (compare a legibilidade)
async function processarPedido(idUsuario) {
  try {
    const usuario = await buscarUsuario(idUsuario);
    const pedidos = await buscarPedidos(usuario.id);
    console.log("async/await -> pedidos de", usuario.nome, ":", pedidos);
  } catch (erro) {
    console.log("algo falhou:", erro.message);
  }
}

processarPedido(1);

// fetch: consumindo uma API pública real
async function buscarPostagem(id) {
  const resposta = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }
  const dados = await resposta.json();
  return dados;
}

buscarPostagem(1)
  .then((postagem) => console.log("postagem recebida:", postagem.title))
  .catch((erro) => console.log("falha ao buscar postagem:", erro.message));

// Rode com: node 04-async-await-e-fetch.js
// (precisa de conexão com a internet para o exemplo do fetch funcionar)
