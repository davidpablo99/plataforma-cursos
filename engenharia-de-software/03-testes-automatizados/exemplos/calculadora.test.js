// Exemplo 1 — Testando a calculadora
import { somar, dividir } from "./calculadora.js";

describe("calculadora", () => {
  test("soma dois números positivos", () => {
    expect(somar(2, 3)).toBe(5);
  });

  test("soma com número negativo", () => {
    expect(somar(5, -3)).toBe(2);
  });

  test("divide dois números", () => {
    expect(dividir(10, 2)).toBe(5);
  });

  test("lança erro ao dividir por zero", () => {
    expect(() => dividir(10, 0)).toThrow("Não é possível dividir por zero");
  });
});

// Rode com: npm test (depois de "npm install" nesta pasta)
