// Exemplo 2 — Testando com mocks (jest.fn), graças à injeção de dependência
import { jest } from "@jest/globals";
import { criarProdutoServico } from "./produtoServico.js";

test("cria produto chamando o repositório injetado", () => {
  const repositorioFalso = {
    adicionar: jest.fn((dados) => ({ id: 1, ...dados })),
  };
  const servico = criarProdutoServico(repositorioFalso);

  const resultado = servico.criar({ nome: "Caneta", preco: 2.5 });

  expect(resultado).toEqual({ id: 1, nome: "Caneta", preco: 2.5 });
  expect(repositorioFalso.adicionar).toHaveBeenCalledWith({ nome: "Caneta", preco: 2.5 });
  expect(repositorioFalso.adicionar).toHaveBeenCalledTimes(1);
});

test("lança erro quando nome não é informado", () => {
  const repositorioFalso = { adicionar: jest.fn() };
  const servico = criarProdutoServico(repositorioFalso);

  expect(() => servico.criar({ preco: 10 })).toThrow("nome é obrigatório");
  expect(repositorioFalso.adicionar).not.toHaveBeenCalled(); // não deveria nem tentar salvar
});

// Rode com: npm test
