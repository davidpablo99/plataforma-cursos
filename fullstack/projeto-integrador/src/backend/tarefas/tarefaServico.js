// Camada de serviço — regras de negócio, recebendo o repositório por injeção
// de dependência (curso de Engenharia de Software (Arquitetura de Software)). Não sabe COMO os dados são persistidos.
import { TarefaNaoEncontradaError, validarDadosNovaTarefa } from "./erros.js";

export function criarTarefaServico(repositorio) {
  return {
    async listar({ categoria, concluida } = {}) {
      const tarefas = await repositorio.todas();
      return tarefas.filter((tarefa) => {
        const combinaCategoria = !categoria || tarefa.categoria === categoria;
        const combinaStatus = concluida === undefined || tarefa.concluida === concluida;
        return combinaCategoria && combinaStatus;
      });
    },

    async criar(dados) {
      validarDadosNovaTarefa(dados);
      return repositorio.adicionar({
        titulo: dados.titulo.trim(),
        categoria: dados.categoria || "geral",
        prioridade: dados.prioridade || "media",
      });
    },

    async concluir(id) {
      const tarefa = await repositorio.buscarPorId(id);
      if (!tarefa) throw new TarefaNaoEncontradaError(id);
      tarefa.concluida = true;
      return repositorio.atualizar(tarefa);
    },

    async remover(id) {
      const removeu = await repositorio.remover(id);
      if (!removeu) throw new TarefaNaoEncontradaError(id);
    },
  };
}
