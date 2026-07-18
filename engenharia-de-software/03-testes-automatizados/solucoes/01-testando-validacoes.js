// Solução 01 — Testando as validações do módulo 06
//
// (Assumindo senhaEhValida exportada de um arquivo "validacoes.js" vizinho,
// igual ao padrão do módulo 10.)

function senhaEhValida(senha) {
  const tamanhoValido = senha.length >= 8;
  const temNumero = /[0-9]/.test(senha);
  return tamanhoValido && temNumero;
}

describe("senhaEhValida", () => {
  test("aceita senha com 8+ caracteres e número", () => {
    expect(senhaEhValida("abc123de")).toBe(true);
  });

  test("rejeita senha curta", () => {
    expect(senhaEhValida("ab1")).toBe(false);
  });

  test("rejeita senha sem número", () => {
    expect(senhaEhValida("abcdefgh")).toBe(false);
  });

  test("rejeita senha vazia", () => {
    expect(senhaEhValida("")).toBe(false);
  });
});

// Rode com: npx jest (ou o script "test" configurado no package.json)
