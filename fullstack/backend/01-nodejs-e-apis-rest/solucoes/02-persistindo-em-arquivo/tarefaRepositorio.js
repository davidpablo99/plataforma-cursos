// Solução 02 — Repositório de tarefas com persistência em arquivo JSON
//
// Raciocínio: este arquivo é uma implementação ALTERNATIVA de repositório
// (comparado ao array em memória do curso de Engenharia de Software (Arquitetura de Software), exemplo 03) — a "interface"
// (todos/adicionar/concluir) continua igual, então qualquer código de
// serviço/controller escrito contra essa interface não precisaria mudar nada
// para usar essa versão em vez da versão em memória.

import fs from "node:fs/promises";

const CAMINHO_ARQUIVO = "./tarefas.json";

async function carregarTarefas() {
  try {
    const conteudo = await fs.readFile(CAMINHO_ARQUIVO, "utf-8");
    return JSON.parse(conteudo);
  } catch (erro) {
    return []; // arquivo ainda não existe na primeira execução
  }
}

async function salvarTarefas(tarefas) {
  await fs.writeFile(CAMINHO_ARQUIVO, JSON.stringify(tarefas, null, 2));
}

export function criarTarefaRepositorio() {
  return {
    async todos() {
      return carregarTarefas();
    },

    async adicionar(titulo) {
      const tarefas = await carregarTarefas();
      const proximoId = tarefas.length > 0 ? Math.max(...tarefas.map((t) => t.id)) + 1 : 1;
      const tarefa = { id: proximoId, titulo, concluida: false };
      tarefas.push(tarefa);
      await salvarTarefas(tarefas);
      return tarefa;
    },

    async concluir(id) {
      const tarefas = await carregarTarefas();
      const tarefa = tarefas.find((t) => t.id === id);
      if (!tarefa) return null;
      tarefa.concluida = true;
      await salvarTarefas(tarefas);
      return tarefa;
    },
  };
}
