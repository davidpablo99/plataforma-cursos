// app.js — só monta o Express e liga as camadas entre si (composition root)
import express from "express";
import { criarProdutoRepositorio } from "./produtoRepositorio.js";
import { criarProdutoServico } from "./produtoServico.js";
import { criarProdutoController } from "./produtoController.js";

const app = express();
app.use(express.json());

// Injeção de dependência "montada" aqui, num único lugar do sistema
const repositorio = criarProdutoRepositorio();
const servico = criarProdutoServico(repositorio);
const controller = criarProdutoController(servico);

app.get("/produtos", controller.listar);
app.get("/produtos/:id", controller.buscarPorId);
app.post("/produtos", controller.criar);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});

// Rode com: npm install && npm start (dentro desta pasta)
// Note como app.js não conhece REGRA DE NEGÓCIO nenhuma — só conecta as peças.
