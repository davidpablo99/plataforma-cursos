# Exercício 03 — Sistema de biblioteca (composição) 🔴

## Enunciado

Modele um pequeno sistema de biblioteca:

1. Classe `Livro` com `titulo`, `autor`, e campo privado `#emprestado` (inicia `false`).
2. Classe `Biblioteca` que **compõe** (tem um array de) `Livro`s, com métodos:
   - `adicionarLivro(livro)` — adiciona um livro ao acervo.
   - `emprestar(titulo)` — encontra o livro pelo título (`.find()`, módulo 05), marca como emprestado. Se não encontrar o livro ou ele já estiver emprestado, lança um erro.
   - `devolver(titulo)` — marca o livro como não emprestado.
   - `listarDisponiveis()` — retorna um array com os títulos dos livros não emprestados (`.filter()` + `.map()`).

## Dica

Repare que `Biblioteca` **não estende** `Livro` — ela **contém** livros (composição, "tem um", não "é um"). Para marcar/verificar `#emprestado`, você vai precisar de um getter e um método na própria classe `Livro` (ex: `get emprestado()` e `marcarComoEmprestado()`), já que `#emprestado` é privado e só pode ser acessado de dentro da classe `Livro`.
