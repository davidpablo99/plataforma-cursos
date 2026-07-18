// Camada de dados — só sabe ler/escrever o arquivo JSON, sem regra de negócio.
// Reaproveita o padrão do módulo "Node.js e Backend" deste curso (exemplo "persistindo em arquivo").
import fs from "node:fs/promises";

const CAMINHO_ARQUIVO = new URL("./tarefas.json", import.meta.url);

async function carregarTarefas() {
  try {
    const conteudo = await fs.readFile(CAMINHO_ARQUIVO, "utf-8");
    return JSON.parse(conteudo);
  } catch (erro) {
    return []; // primeira execução: arquivo ainda não existe
  }
}

async function salvarTarefas(tarefas) {
  await fs.writeFile(CAMINHO_ARQUIVO, JSON.stringify(tarefas, null, 2));
}

export function criarTarefaRepositorio() {
  return {
    async todas() {
      return carregarTarefas();
    },

    async buscarPorId(id) {
      const tarefas = await carregarTarefas();
      return tarefas.find((t) => t.id === id) ?? null;
    },

    async adicionar(dados) {
      const tarefas = await carregarTarefas();
      const proximoId = tarefas.length > 0 ? Math.max(...tarefas.map((t) => t.id)) + 1 : 1;
      const tarefa = { id: proximoId, concluida: false, ...dados };
      tarefas.push(tarefa);
      await salvarTarefas(tarefas);
      return tarefa;
    },

    async atualizar(tarefaAtualizada) {
      const tarefas = await carregarTarefas();
      const indice = tarefas.findIndex((t) => t.id === tarefaAtualizada.id);
      if (indice === -1) return null;
      tarefas[indice] = tarefaAtualizada;
      await salvarTarefas(tarefas);
      return tarefaAtualizada;
    },

    async remover(id) {
      const tarefas = await carregarTarefas();
      const tarefasRestantes = tarefas.filter((t) => t.id !== id);
      const removeu = tarefasRestantes.length !== tarefas.length;
      await salvarTarefas(tarefasRestantes);
      return removeu;
    },
  };
}
