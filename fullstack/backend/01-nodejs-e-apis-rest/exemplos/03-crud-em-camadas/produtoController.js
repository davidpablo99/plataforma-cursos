// Camada de apresentação — traduz requisição/resposta HTTP para chamadas de serviço
export function criarProdutoController(servico) {
  return {
    listar: (req, res) => {
      res.json(servico.listar());
    },

    buscarPorId: (req, res) => {
      try {
        const produto = servico.buscarPorId(Number(req.params.id));
        res.json(produto);
      } catch (erro) {
        res.status(404).json({ erro: erro.message });
      }
    },

    criar: (req, res) => {
      try {
        const produto = servico.criar(req.body);
        res.status(201).json(produto);
      } catch (erro) {
        res.status(400).json({ erro: erro.message });
      }
    },
  };
}
