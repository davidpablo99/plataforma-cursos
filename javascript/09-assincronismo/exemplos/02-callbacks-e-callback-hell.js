// Exemplo 2 — Callbacks e o "callback hell"

function buscarUsuario(id, callback) {
  setTimeout(() => callback({ id, nome: "Ana" }), 300);
}

function buscarPedidos(idUsuario, callback) {
  setTimeout(() => callback([{ id: 100, item: "Notebook" }]), 300);
}

function buscarDetalhesDoPedido(idPedido, callback) {
  setTimeout(() => callback({ id: idPedido, status: "enviado" }), 300);
}

// Uso simples (sem aninhar)
buscarUsuario(1, (usuario) => {
  console.log("usuário:", usuario);
});

// Callback hell: cada passo depende do anterior, o código "cresce para a direita"
buscarUsuario(1, (usuario) => {
  buscarPedidos(usuario.id, (pedidos) => {
    buscarDetalhesDoPedido(pedidos[0].id, (detalhes) => {
      console.log("callback hell -> detalhes:", detalhes);
      // se precisássemos tratar erro aqui, teríamos que checar em CADA nível
    });
  });
});

// Rode com: node 02-callbacks-e-callback-hell.js
// Compare com o exemplo 03, que resolve o mesmo problema com Promises encadeadas.
