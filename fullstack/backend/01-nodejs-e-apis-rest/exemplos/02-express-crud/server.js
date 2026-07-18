// Exemplo 2 — CRUD simples com Express, middlewares e códigos de status
//
// Para rodar: dentro desta pasta, "npm install" e depois "npm start"

import express from "express";

const app = express();
app.use(express.json());

// Middleware de log — roda antes de TODAS as rotas
function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next(); // sem isso, a requisição fica "travada" para sempre
}
app.use(logger);

let produtos = [{ id: 1, nome: "Notebook", preco: 3500 }];
let proximoId = 2;

app.get("/produtos", (req, res) => {
  res.json(produtos);
});

app.get("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((p) => p.id === id);
  if (!produto) return res.status(404).json({ erro: "Produto não encontrado" });
  res.json(produto);
});

app.post("/produtos", (req, res) => {
  const { nome, preco } = req.body;
  if (!nome || preco == null) {
    return res.status(400).json({ erro: "nome e preco são obrigatórios" });
  }
  const novoProduto = { id: proximoId++, nome, preco };
  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

app.delete("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = produtos.findIndex((p) => p.id === id);
  if (indice === -1) return res.status(404).json({ erro: "Produto não encontrado" });
  produtos.splice(indice, 1);
  res.status(204).send();
});

// Middleware de tratamento de erro — sempre por ÚLTIMO
function tratadorDeErros(erro, req, res, next) {
  console.error(erro.stack);
  res.status(500).json({ erro: "Algo deu errado no servidor" });
}
app.use(tratadorDeErros);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});

// Teste as rotas com, por exemplo:
// curl http://localhost:3000/produtos
// curl -X POST http://localhost:3000/produtos -H "Content-Type: application/json" -d '{"nome":"Mouse","preco":60}'
// curl -X DELETE http://localhost:3000/produtos/1
