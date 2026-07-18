// Exemplo 2 — Serviço com injeção de dependência (reaproveitando o módulo 02 deste curso (Arquitetura de Software))
export function criarProdutoServico(repositorio) {
  return {
    criar(dados) {
      if (!dados.nome) throw new Error("nome é obrigatório");
      return repositorio.adicionar(dados);
    },
  };
}
