// Solução 01 — API de tarefas
//
// Raciocínio: PATCH (não PUT) é o método convencionalmente usado quando
// atualizamos só UM campo de um recurso ("concluir" muda apenas
// "concluida", não o objeto inteiro) — PUT é mais associado a substituir o
// recurso inteiro. O 404 é checado ANTES de tentar mexer na tarefa,
// seguindo o mesmo padrão de "validar na borda" do módulo 08.

import express from "express";

const app = express();
app.use(express.json());

let tarefas = [];
let proximoId = 1;

app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ erro: "titulo é obrigatório" });
  }
  const tarefa = { id: proximoId++, titulo, concluida: false };
  tarefas.push(tarefa);
  res.status(201).json(tarefa);
});

app.patch("/tarefas/:id/concluir", (req, res) => {
  const id = Number(req.params.id);
  const tarefa = tarefas.find((t) => t.id === id);
  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }
  tarefa.concluida = true;
  res.json(tarefa);
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
