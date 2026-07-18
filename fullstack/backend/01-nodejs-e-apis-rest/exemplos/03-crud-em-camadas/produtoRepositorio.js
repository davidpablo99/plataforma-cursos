// Camada de dados — só sabe armazenar/buscar, sem regra de negócio
export function criarProdutoRepositorio() {
  const produtos = [{ id: 1, nome: "Notebook", preco: 3500 }];
  let proximoId = 2;

  return {
    todos: () => produtos,
    buscarPorId: (id) => produtos.find((p) => p.id === id) ?? null,
    adicionar: (dados) => {
      const produto = { id: proximoId++, ...dados };
      produtos.push(produto);
      return produto;
    },
  };
}
