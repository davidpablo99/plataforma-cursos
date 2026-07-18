// Exemplo 3 — Promises: criação, encadeamento e Promise.all

function buscarUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error("ID inválido"));
      } else {
        resolve({ id, nome: "Ana" });
      }
    }, 300);
  });
}

function buscarPedidos(idUsuario) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 100, item: "Notebook" }]), 300);
  });
}

function buscarDetalhesDoPedido(idPedido) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: idPedido, status: "enviado" }), 300);
  });
}

// Uso simples
buscarUsuario(1)
  .then((usuario) => console.log("usuário:", usuario))
  .catch((erro) => console.log("erro:", erro.message))
  .finally(() => console.log("busca de usuário finalizada"));

// Encadeamento: resolve o "callback hell" do exemplo 02, sem aninhar
buscarUsuario(1)
  .then((usuario) => buscarPedidos(usuario.id))
  .then((pedidos) => buscarDetalhesDoPedido(pedidos[0].id))
  .then((detalhes) => console.log("cadeia de promises -> detalhes:", detalhes))
  .catch((erro) => console.log("algo falhou na cadeia:", erro.message));

// Testando o caminho de erro
buscarUsuario(-1).catch((erro) => console.log("erro esperado:", erro.message));

// Promise.all: roda em paralelo, não em sequência
Promise.all([buscarUsuario(1), buscarPedidos(1)]).then(([usuario, pedidos]) => {
  console.log("em paralelo ->", usuario, pedidos);
});

// Rode com: node 03-promises.js
