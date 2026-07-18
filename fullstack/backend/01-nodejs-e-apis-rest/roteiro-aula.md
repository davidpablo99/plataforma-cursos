# Roteiro de aula — Node.js e backend

**Duração estimada:** 90–110 min (fortemente recomendado dividir em 3 vídeos: "Node nativo" / "Express e rotas" / "arquitetura em camadas na prática")

## Gancho de abertura (1 min)
"Hoje colocamos JavaScript para rodar um servidor de verdade — o mesmo tipo de coisa que atende milhões de requisições em produtos reais."

## Blocos da aula

1. **(6 min)** Módulos nativos — `fs`, `path`, `process`, exemplos rápidos de leitura/escrita de arquivo.
2. **(8 min)** Servidor HTTP "na mão" com `http.createServer` — rodar, abrir no navegador, mostrar a resposta.
3. **(6 min)** Instalar e configurar Express — reescrever o mesmo servidor, comparando a quantidade de código.
4. **(12 min)** Rotas e métodos HTTP — construir um CRUD simples de produtos (GET, POST, DELETE), testando cada rota com o navegador e com uma ferramenta tipo Thunder Client/Postman/curl.
5. **(5 min)** Códigos de status — reforçar por que `201` em vez de `200` no POST, `404` quando não encontra, etc.
6. **(10 min)** Middleware — construir `logger` e `tratadorDeErros`, mostrar `next()` sendo esquecido de propósito (a requisição "trava") para reforçar por que ele é obrigatório.
7. **(15 min)** Arquitetura em camadas — refatorar o CRUD de produtos em controller/serviço/repositório, reconectando explicitamente com o curso de Engenharia de Software (Arquitetura de Software).

## Atividade prática em aula
Pedir para o aluno adicionar uma rota `PUT /produtos/:id` seguindo a mesma arquitetura em camadas construída na aula, incluindo validação (módulo 08) e o código de status correto (200 em sucesso, 404 se não encontrar).

## Encerramento
Avisar que o curso de Engenharia de Software (Testes Automatizados) vai mostrar como testar essas camadas isoladamente, e que o módulo "Projeto Integrador" deste curso (projeto final) vai integrar essa API com o front-end construído no módulo 11.

## Pontos de atenção para gravação
- Testar cada rota AO VIVO com uma ferramenta de requisição (Postman, Thunder Client, ou `curl` no terminal) — não só mostrar o código, mostrar a resposta HTTP de verdade.
- Reforçar bastante o `next()` no middleware — é um erro comum de quem está começando com Express.
