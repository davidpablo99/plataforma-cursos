// Solução 02 — Testando com mock de repositório
//
// Raciocínio: nenhum destes testes usa a classe Livro ou LivroRepositorio de
// verdade — cada mock é um objeto simples com só os métodos que
// BibliotecaServico realmente chama. Isso é possível porque
// BibliotecaServico só depende do "formato" do repositório (o contrato),
// não da implementação concreta — exatamente o ponto central do módulo 02 deste curso (Arquitetura de Software).

import { jest } from "@jest/globals";

class BibliotecaServico {
  constructor(repositorio) {
    this.repositorio = repositorio;
  }

  emprestar(titulo) {
    const livro = this.repositorio.buscarPorTitulo(titulo);
    if (!livro) throw new Error("Livro não encontrado");
    if (livro.emprestado) throw new Error("Livro já emprestado");
    livro.marcarComoEmprestado();
  }
}

test("emprestar chama buscarPorTitulo com o título certo", () => {
  const livroFalso = { titulo: "Clean Code", emprestado: false, marcarComoEmprestado: jest.fn() };
  const repositorioFalso = { buscarPorTitulo: jest.fn(() => livroFalso) };
  const servico = new BibliotecaServico(repositorioFalso);

  servico.emprestar("Clean Code");

  expect(repositorioFalso.buscarPorTitulo).toHaveBeenCalledWith("Clean Code");
  expect(livroFalso.marcarComoEmprestado).toHaveBeenCalledTimes(1);
});

test("lança erro se o livro não for encontrado", () => {
  const repositorioFalso = { buscarPorTitulo: jest.fn(() => null) };
  const servico = new BibliotecaServico(repositorioFalso);

  expect(() => servico.emprestar("Livro Inexistente")).toThrow("Livro não encontrado");
});

test("lança erro se o livro já estiver emprestado", () => {
  const livroFalso = { titulo: "Clean Code", emprestado: true, marcarComoEmprestado: jest.fn() };
  const repositorioFalso = { buscarPorTitulo: jest.fn(() => livroFalso) };
  const servico = new BibliotecaServico(repositorioFalso);

  expect(() => servico.emprestar("Clean Code")).toThrow("Livro já emprestado");
  expect(livroFalso.marcarComoEmprestado).not.toHaveBeenCalled();
});
