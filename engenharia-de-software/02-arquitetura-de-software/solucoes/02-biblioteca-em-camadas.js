// Solução 02 — Biblioteca em camadas
//
// Raciocínio: LivroRepositorio é a ÚNICA parte do código que sabe COMO os
// livros são guardados (aqui, um array em memória). BibliotecaServico só
// conhece O QUE pode ser feito com o repositório (todos/buscarPorTitulo/
// salvar) — por isso, trocar o array por um arquivo JSON, um banco SQLite ou
// uma API remota exigiria reescrever SÓ o LivroRepositorio, mantendo
// BibliotecaServico intocado (é a inversão de dependência do teoria.md,
// seção 2, aplicada de ponta a ponta).

class Livro {
  #emprestado = false;

  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
  }

  get emprestado() { return this.#emprestado; }
  marcarComoEmprestado() { this.#emprestado = true; }
  marcarComoDisponivel() { this.#emprestado = false; }
}

class LivroRepositorio {
  #livros = [];

  todos() {
    return this.#livros;
  }

  buscarPorTitulo(titulo) {
    return this.#livros.find((l) => l.titulo === titulo) ?? null;
  }

  salvar(livro) {
    if (!this.buscarPorTitulo(livro.titulo)) {
      this.#livros.push(livro);
    }
  }
}

class BibliotecaServico {
  constructor(repositorio) {
    this.repositorio = repositorio;
  }

  adicionarLivro(livro) {
    this.repositorio.salvar(livro);
  }

  emprestar(titulo) {
    const livro = this.repositorio.buscarPorTitulo(titulo);
    if (!livro) throw new Error("Livro não encontrado");
    if (livro.emprestado) throw new Error("Livro já emprestado");
    livro.marcarComoEmprestado();
  }

  devolver(titulo) {
    const livro = this.repositorio.buscarPorTitulo(titulo);
    if (!livro) throw new Error("Livro não encontrado");
    livro.marcarComoDisponivel();
  }

  listarDisponiveis() {
    return this.repositorio.todos().filter((l) => !l.emprestado).map((l) => l.titulo);
  }
}

const repositorio = new LivroRepositorio();
const biblioteca = new BibliotecaServico(repositorio);

biblioteca.adicionarLivro(new Livro("Clean Code", "Robert Martin"));
biblioteca.adicionarLivro(new Livro("Eloquent JavaScript", "Marijn Haverbeke"));

console.log(biblioteca.listarDisponiveis());
biblioteca.emprestar("Clean Code");
console.log(biblioteca.listarDisponiveis());

// Resposta da pergunta do enunciado: zero linhas de BibliotecaServico
// precisariam mudar — só LivroRepositorio (a implementação de armazenamento)
// seria substituída por uma versão que lê/escreve um arquivo JSON.
