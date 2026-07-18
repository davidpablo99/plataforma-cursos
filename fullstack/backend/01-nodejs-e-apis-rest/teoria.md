# Node.js e backend

## Objetivo do módulo

Até aqui, JS rodou no navegador (DOM) ou em scripts isolados. Este módulo usa o Node.js para construir um **servidor**: um programa que fica esperando requisições (de um navegador, de um app mobile, de outro sistema) e responde com dados — a base de qualquer back-end.

## 1. O que é o Node.js (revisão e aprofundamento)

Node.js é um ambiente de execução que roda JavaScript **fora do navegador**, usando o mesmo motor V8 do Chrome. Isso permite usar JS para: servidores web, scripts de linha de comando, ferramentas de build, automações. Diferente do navegador, Node não tem `document`/`window`, mas tem módulos próprios: `fs` (arquivos), `path` (caminhos), `http` (servidor web), `process` (informações do processo em execução).

## 2. Módulos nativos do Node

```js
import fs from "node:fs/promises"; // manipulação de arquivos (versão com Promises)
import path from "node:path";       // manipulação de caminhos de arquivo

// Lendo um arquivo
const conteudo = await fs.readFile("dados.txt", "utf-8");
console.log(conteudo);

// Escrevendo um arquivo
await fs.writeFile("saida.txt", "Olá, arquivo!");

// path.join monta caminhos de forma segura, independente do sistema operacional
const caminhoCompleto = path.join("pasta", "subpasta", "arquivo.txt");
console.log(caminhoCompleto); // "pasta/subpasta/arquivo.txt" (ou com \ no Windows)

console.log(process.env.NODE_ENV); // variáveis de ambiente (configuração externa)
console.log(process.argv);          // argumentos passados na linha de comando
```

## 3. Criando um servidor HTTP "na mão" (módulo nativo `http`)

```js
import http from "node:http";

const servidor = http.createServer((requisicao, resposta) => {
  resposta.writeHead(200, { "Content-Type": "application/json" });
  resposta.end(JSON.stringify({ mensagem: "Olá do servidor!" }));
});

servidor.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
```

Isso já é um servidor real — abrir `http://localhost:3000` no navegador (ou usar `fetch`, módulo 09) já retorna essa resposta. Mas fazer isso "na mão" para múltiplas rotas, métodos HTTP e parsing de JSON fica repetitivo rapidamente — é para isso que existe o Express.

## 4. Express — o framework web mais usado no ecossistema Node

```bash
npm install express
```

```js
import express from "express";

const app = express();
app.use(express.json()); // habilita o parsing automático de corpo JSON nas requisições

app.get("/", (req, res) => {
  res.json({ mensagem: "Olá do Express!" });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
```

## 5. Rotas e métodos HTTP (a base de uma API REST)

| Método | Uso convencional |
|---|---|
| `GET` | Buscar dados (não deve alterar nada no servidor) |
| `POST` | Criar um novo recurso |
| `PUT`/`PATCH` | Atualizar um recurso existente |
| `DELETE` | Remover um recurso |

```js
const produtos = [{ id: 1, nome: "Notebook", preco: 3500 }];

app.get("/produtos", (req, res) => {
  res.json(produtos);
});

app.get("/produtos/:id", (req, res) => {
  const id = Number(req.params.id); // parâmetro de rota, sempre chega como string
  const produto = produtos.find((p) => p.id === id);
  if (!produto) return res.status(404).json({ erro: "Produto não encontrado" });
  res.json(produto);
});

app.post("/produtos", (req, res) => {
  const novoProduto = { id: produtos.length + 1, ...req.body };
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
```

Cada combinação (método + caminho) é uma **rota**. `req.params` traz parâmetros da URL (`:id`), `req.body` traz o corpo da requisição (JSON enviado pelo cliente), `req.query` traz parâmetros de busca (`?busca=notebook`).

## 6. Códigos de status HTTP essenciais

| Código | Significado |
|---|---|
| `200 OK` | Sucesso genérico |
| `201 Created` | Recurso criado com sucesso |
| `204 No Content` | Sucesso, sem corpo de resposta (comum em DELETE) |
| `400 Bad Request` | O cliente enviou dados inválidos |
| `401 Unauthorized` | Falta autenticação |
| `403 Forbidden` | Autenticado, mas sem permissão |
| `404 Not Found` | Recurso não existe |
| `500 Internal Server Error` | Erro inesperado no servidor |

## 7. Middleware — interceptando requisições

Um middleware é uma função que roda **entre** a requisição chegar e a rota final responder — usado para autenticação, logging, validação, tratamento de erro.

```js
function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next(); // OBRIGATÓRIO: passa para o próximo middleware/rota, senão a requisição "trava"
}

app.use(logger); // aplica a TODAS as rotas

function tratadorDeErros(erro, req, res, next) {
  console.error(erro.stack);
  res.status(500).json({ erro: "Algo deu errado no servidor" });
}

app.use(tratadorDeErros); // deve ficar por ÚLTIMO, depois de todas as rotas
```

Middlewares reaproveitam o padrão Decorator (curso de Engenharia de Software (Padrões de Projeto)) — cada um "envolve" o processamento da requisição com uma responsabilidade extra, sem que as rotas precisem repetir essa lógica.

## 8. Aplicando arquitetura em camadas (curso de Engenharia de Software (Arquitetura de Software)) numa API real

```
src/
├── produtos/
│   ├── produtoController.js  # recebe req/res, chama o serviço, formata a resposta
│   ├── produtoServico.js     # regras de negócio (validações, cálculos)
│   └── produtoRepositorio.js # acesso aos dados (aqui, em memória; poderia ser um banco real)
└── app.js                     # configura o Express, registra as rotas
```

```js
// produtoRepositorio.js
export function criarProdutoRepositorio() {
  const produtos = [];
  return {
    todos: () => produtos,
    adicionar: (produto) => produtos.push(produto),
  };
}

// produtoServico.js
export function criarProdutoServico(repositorio) {
  return {
    listar: () => repositorio.todos(),
    criar: (dados) => {
      if (!dados.nome || dados.preco == null) throw new Error("Dados inválidos");
      repositorio.adicionar(dados);
      return dados;
    },
  };
}

// produtoController.js — traduz HTTP para chamadas de serviço
export function criarProdutoController(servico) {
  return {
    listar: (req, res) => res.json(servico.listar()),
    criar: (req, res) => {
      try {
        const produto = servico.criar(req.body);
        res.status(201).json(produto);
      } catch (erro) {
        res.status(400).json({ erro: erro.message });
      }
    },
  };
}
```

Essa estrutura reaproveita diretamente o que foi visto no curso de Engenharia de Software (Arquitetura de Software: camadas + injeção de dependência) — agora aplicado a um contexto real de API.

## Resumo do módulo

- Node.js roda JS fora do navegador, com módulos próprios (`fs`, `path`, `http`, `process`).
- `http.createServer` cria um servidor "na mão"; Express simplifica rotas, parsing e middlewares.
- Rotas combinam método HTTP + caminho; `req.params`/`req.body`/`req.query` trazem dados da requisição.
- Códigos de status HTTP comunicam o resultado de forma padronizada (200, 201, 400, 404, 500...).
- Middlewares interceptam requisições para logging, autenticação, tratamento de erro (padrão Decorator).
- Organizar em camadas (controller → serviço → repositório) aplica diretamente a arquitetura do curso de Engenharia de Software (Arquitetura de Software).
