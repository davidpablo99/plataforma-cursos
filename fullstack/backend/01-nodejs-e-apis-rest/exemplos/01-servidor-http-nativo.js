// Exemplo 1 — Servidor HTTP nativo (sem framework)

import http from "node:http";

const servidor = http.createServer((requisicao, resposta) => {
  resposta.writeHead(200, { "Content-Type": "application/json" });
  resposta.end(JSON.stringify({ mensagem: "Olá do servidor!", url: requisicao.url }));
});

servidor.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});

// Rode com: node 01-servidor-http-nativo.js
// Depois abra http://localhost:3000 no navegador (ou rode: curl http://localhost:3000)
// Pare o servidor com Ctrl+C
