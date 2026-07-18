// Solução 02 — Buscando em paralelo
//
// Raciocínio: o erro mais comum aqui seria usar um "for" com "await" dentro
// (buscando um usuário de cada vez) — isso funcionaria, mas desperdiçaria
// tempo, já que cada busca não depende da anterior. Ao transformar os ids em
// um array de Promises com .map() e entregar tudo de uma vez para
// Promise.all, todas as buscas começam JUNTAS, e o tempo total é o da busca
// mais lenta, não a soma de todas.

function buscarUsuario(id) {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ id, nome: `Usuário ${id}` }), 1000)
  );
}

async function buscarVariosUsuarios(ids) {
  const promessas = ids.map((id) => buscarUsuario(id));
  return Promise.all(promessas);
}

console.time("busca em paralelo");
buscarVariosUsuarios([1, 2, 3]).then((usuarios) => {
  console.log(usuarios);
  console.timeEnd("busca em paralelo"); // ~1000ms, não ~3000ms
});
