# Exercício 02 — Testando com mock de repositório 🔴

## Enunciado

Pegue o `BibliotecaServico` do módulo 02 deste curso (Arquitetura de Software: exercício 02) e escreva testes usando `jest.fn()` para simular o `LivroRepositorio`, cobrindo:

1. `emprestar(titulo)` chama `buscarPorTitulo` no repositório com o título certo.
2. `emprestar(titulo)` lança erro se o repositório retornar `null` (livro não encontrado) — sem precisar de um repositório de verdade.
3. `emprestar(titulo)` lança erro se o livro (retornado pelo mock) já estiver marcado como emprestado.

## Dica

Você pode criar um "livro falso" simples, sem usar a classe `Livro` de verdade:
```js
const livroFalso = {
  titulo: "Clean Code",
  emprestado: false,
  marcarComoEmprestado: jest.fn(),
};
const repositorioFalso = {
  buscarPorTitulo: jest.fn(() => livroFalso),
};
```
Isso permite testar `BibliotecaServico` **isoladamente**, sem depender de como `LivroRepositorio`/`Livro` realmente funcionam — só o "contrato" (quais métodos existem) importa para o teste.
