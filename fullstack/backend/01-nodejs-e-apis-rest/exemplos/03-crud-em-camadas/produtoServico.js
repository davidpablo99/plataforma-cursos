// Camada de serviço — regra de negócio, não sabe COMO os dados são guardados
export function criarProdutoServico(repositorio) {
  return {
    listar: () => repositorio.todos(),

    buscarPorId: (id) => {
      const produto = repositorio.buscarPorId(id);
      if (!produto) throw new Error("Produto não encontrado");
      return produto;
    },

    criar: (dados) => {
      if (!dados.nome || dados.preco == null) {
        throw new Error("nome e preco são obrigatórios");
      }
      if (dados.preco < 0) {
        throw new Error("preco não pode ser negativo");
      }
      return repositorio.adicionar(dados);
    },
  };
}
