// Camada de apresentação — traduz requisição/resposta HTTP para chamadas de serviço.
// Reconhece os erros customizados (módulo 08) e escolhe o status HTTP correto (módulo "Node.js e Backend" deste curso).
import { TarefaInvalidaError, TarefaNaoEncontradaError } from "./erros.js";

export function criarTarefaController(servico) {
  return {
    async listar(req, res) {
      const { categoria, concluida } = req.query;
      const filtro = {
        categoria,
        concluida: concluida === undefined ? undefined : concluida === "true",
      };
      res.json(await servico.listar(filtro));
    },

    async criar(req, res) {
      try {
        const tarefa = await servico.criar(req.body);
        res.status(201).json(tarefa);
      } catch (erro) {
        if (erro instanceof TarefaInvalidaError) {
          return res.status(400).json({ erro: erro.message });
        }
        throw erro; // erro inesperado -> tratador de erros global (app.js)
      }
    },

    async concluir(req, res) {
      try {
        const tarefa = await servico.concluir(Number(req.params.id));
        res.json(tarefa);
      } catch (erro) {
        if (erro instanceof TarefaNaoEncontradaError) {
          return res.status(404).json({ erro: erro.message });
        }
        throw erro;
      }
    },

    async remover(req, res) {
      try {
        await servico.remover(Number(req.params.id));
        res.status(204).send();
      } catch (erro) {
        if (erro instanceof TarefaNaoEncontradaError) {
          return res.status(404).json({ erro: erro.message });
        }
        throw erro;
      }
    },
  };
}
