# Exercício 02 — Biblioteca em camadas 🔴

## Enunciado

Pegue a classe `Biblioteca` do módulo 07 (exercício 03) e refatore-a em camadas:

1. `LivroRepositorio`: guarda os livros (pode ser um array em memória mesmo), com métodos `todos()`, `buscarPorTitulo(titulo)`, `salvar(livro)`.
2. `BibliotecaServico`: recebe um `LivroRepositorio` **injetado** no constructor, e implementa as regras de negócio (`emprestar`, `devolver`, `listarDisponiveis`) chamando o repositório, sem conhecer detalhes de como os livros são armazenados.

## Objetivo

Depois de pronto, responda: se amanhã você quisesse trocar o "armazenamento em array" por um arquivo JSON salvo em disco, quantas linhas de `BibliotecaServico` precisariam mudar? (Resposta esperada: nenhuma — só `LivroRepositorio` mudaria.)
