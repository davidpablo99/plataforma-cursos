import express from "express";
import { criarTarefaRepositorio } from "./tarefaRepositorio.js";

const app = express();
app.use(express.json());

const repositorio = criarTarefaRepositorio();

app.get("/tarefas", async (req, res) => {
  res.json(await repositorio.todos());
});

app.post("/tarefas", async (req, res) => {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ erro: "titulo é obrigatório" });
  }
  const tarefa = await repositorio.adicionar(titulo);
  res.status(201).json(tarefa);
});

app.patch("/tarefas/:id/concluir", async (req, res) => {
  const tarefa = await repositorio.concluir(Number(req.params.id));
  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }
  res.json(tarefa);
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
  console.log("As tarefas agora sobrevivem a um reinício do servidor (tarefas.json)");
});
