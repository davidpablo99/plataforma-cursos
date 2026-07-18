// Testes unitários da camada de serviço, usando mocks do repositório (curso de Engenharia de Software (Testes Automatizados)).
// Nenhum destes testes toca o sistema de arquivos de verdade.
import { jest } from "@jest/globals";
import { criarTarefaServico } from "./tarefaServico.js";

function criarRepositorioFalso(overrides = {}) {
  return {
    todas: jest.fn(async () => []),
    buscarPorId: jest.fn(async () => null),
    adicionar: jest.fn(async (dados) => ({ id: 1, concluida: false, ...dados })),
    atualizar: jest.fn(async (tarefa) => tarefa),
    remover: jest.fn(async () => true),
    ...overrides,
  };
}

describe("tarefaServico.criar", () => {
  test("cria tarefa com valores padrão quando categoria/prioridade não informados", async () => {
    const repositorioFalso = criarRepositorioFalso();
    const servico = criarTarefaServico(repositorioFalso);

    const tarefa = await servico.criar({ titulo: "Estudar Node" });

    expect(tarefa).toEqual({
      id: 1,
      concluida: false,
      titulo: "Estudar Node",
      categoria: "geral",
      prioridade: "media",
    });
    expect(repositorioFalso.adicionar).toHaveBeenCalledTimes(1);
  });

  test("lança erro quando titulo está vazio", async () => {
    const repositorioFalso = criarRepositorioFalso();
    const servico = criarTarefaServico(repositorioFalso);

    await expect(servico.criar({ titulo: "" })).rejects.toThrow("titulo é obrigatório");
    expect(repositorioFalso.adicionar).not.toHaveBeenCalled();
  });

  test("lança erro quando prioridade é inválida", async () => {
    const repositorioFalso = criarRepositorioFalso();
    const servico = criarTarefaServico(repositorioFalso);

    await expect(
      servico.criar({ titulo: "Tarefa", prioridade: "urgentissima" })
    ).rejects.toThrow(/prioridade deve ser uma de/);
  });
});

describe("tarefaServico.concluir", () => {
  test("marca a tarefa como concluída", async () => {
    const tarefaFalsa = { id: 1, titulo: "Tarefa", concluida: false };
    const repositorioFalso = criarRepositorioFalso({
      buscarPorId: jest.fn(async () => tarefaFalsa),
    });
    const servico = criarTarefaServico(repositorioFalso);

    const resultado = await servico.concluir(1);

    expect(resultado.concluida).toBe(true);
    expect(repositorioFalso.atualizar).toHaveBeenCalledWith(
      expect.objectContaining({ id: 1, concluida: true })
    );
  });

  test("lança TarefaNaoEncontradaError se o id não existir", async () => {
    const repositorioFalso = criarRepositorioFalso(); // buscarPorId retorna null por padrão
    const servico = criarTarefaServico(repositorioFalso);

    await expect(servico.concluir(999)).rejects.toThrow("Tarefa com id 999 não encontrada");
  });
});

describe("tarefaServico.listar", () => {
  test("filtra por categoria e status", async () => {
    const tarefas = [
      { id: 1, titulo: "A", categoria: "trabalho", concluida: false },
      { id: 2, titulo: "B", categoria: "trabalho", concluida: true },
      { id: 3, titulo: "C", categoria: "pessoal", concluida: false },
    ];
    const repositorioFalso = criarRepositorioFalso({ todas: jest.fn(async () => tarefas) });
    const servico = criarTarefaServico(repositorioFalso);

    const resultado = await servico.listar({ categoria: "trabalho", concluida: false });

    expect(resultado).toEqual([tarefas[0]]);
  });
});
