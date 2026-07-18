// Composition root: monta as camadas (repositório -> serviço -> controller)
// e registra as rotas Express. Não contém regra de negócio nenhuma.
import express from "express";
import cors from "cors";
import { criarTarefaRepositorio } from "./tarefas/tarefaRepositorio.js";
import { criarTarefaServico } from "./tarefas/tarefaServico.js";
import { criarTarefaController } from "./tarefas/tarefaController.js";

const app = express();
app.use(cors());
app.use(express.json());

function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
}
app.use(logger);

const repositorio = criarTarefaRepositorio();
const servico = criarTarefaServico(repositorio);
const controller = criarTarefaController(servico);

app.get("/tarefas", controller.listar);
app.post("/tarefas", controller.criar);
app.patch("/tarefas/:id/concluir", controller.concluir);
app.delete("/tarefas/:id", controller.remover);

// Tratador de erros global — captura qualquer erro inesperado não tratado
// nos controllers, evitando vazar stack trace para o cliente (módulo 08).
function tratadorDeErros(erro, req, res, next) {
  console.error(erro.stack);
  res.status(500).json({ erro: "Algo deu errado no servidor" });
}
app.use(tratadorDeErros);

const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`Servidor do Gerenciador de Tarefas rodando em http://localhost:${PORTA}`);
});
