// Solução 03 — Sistema de biblioteca (composição)
//
// Raciocínio: Biblioteca "tem" livros (composição), não "é um" livro —
// por isso ela guarda um array de instâncias de Livro em vez de estender a
// classe. Cada Livro protege seu próprio estado (#emprestado) e só expõe
// formas controladas de mudar esse estado (marcarComoEmprestado /
// marcarComoDisponivel) — a Biblioteca não mexe direto no campo privado,
// ela pede para o próprio Livro se atualizar.

class Livro {
  #emprestado = false;

  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
  }

  get emprestado() {
    return this.#emprestado;
  }

  marcarComoEmprestado() {
    this.#emprestado = true;
  }

  marcarComoDisponivel() {
    this.#emprestado = false;
  }
}

class Biblioteca {
  constructor() {
    this.acervo = []; // array de Livro — composição
  }

  adicionarLivro(livro) {
    this.acervo.push(livro);
  }

  emprestar(titulo) {
    const livro = this.acervo.find((l) => l.titulo === titulo);
    if (!livro) throw new Error("Livro não encontrado");
    if (livro.emprestado) throw new Error("Livro já emprestado");
    livro.marcarComoEmprestado();
  }

  devolver(titulo) {
    const livro = this.acervo.find((l) => l.titulo === titulo);
    if (!livro) throw new Error("Livro não encontrado");
    livro.marcarComoDisponivel();
  }

  listarDisponiveis() {
    return this.acervo.filter((l) => !l.emprestado).map((l) => l.titulo);
  }
}

const biblioteca = new Biblioteca();
biblioteca.adicionarLivro(new Livro("Clean Code", "Robert Martin"));
biblioteca.adicionarLivro(new Livro("Eloquent JavaScript", "Marijn Haverbeke"));

console.log(biblioteca.listarDisponiveis()); // ["Clean Code", "Eloquent JavaScript"]

biblioteca.emprestar("Clean Code");
console.log(biblioteca.listarDisponiveis()); // ["Eloquent JavaScript"]

biblioteca.devolver("Clean Code");
console.log(biblioteca.listarDisponiveis()); // ["Clean Code", "Eloquent JavaScript"]

try {
  biblioteca.emprestar("Livro Inexistente");
} catch (erro) {
  console.log("Erro:", erro.message); // "Livro não encontrado"
}
