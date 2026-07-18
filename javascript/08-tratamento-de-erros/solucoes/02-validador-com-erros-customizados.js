// Solução 02 — Validador de cadastro com erros customizados
//
// Raciocínio: ter uma classe de erro para CADA tipo de problema de negócio
// permite que quem chama a função reaja de forma diferente para cada caso
// (ex: destacar um campo específico do formulário) em vez de fazer parsing
// de mensagens de texto para "adivinhar" qual foi o problema.

class CampoObrigatorioError extends Error {
  constructor(campo) {
    super(`O campo "${campo}" é obrigatório`);
    this.name = "CampoObrigatorioError";
  }
}

class IdadeInvalidaError extends Error {
  constructor(idade) {
    super(`Idade inválida: ${idade}`);
    this.name = "IdadeInvalidaError";
  }
}

function validarCadastro({ nome, idade }) {
  if (!nome) {
    throw new CampoObrigatorioError("nome");
  }
  if (idade < 0 || idade > 120) {
    throw new IdadeInvalidaError(idade);
  }
  return true;
}

function testar(dados) {
  try {
    console.log(validarCadastro(dados));
  } catch (erro) {
    if (erro instanceof CampoObrigatorioError) {
      console.log("Campo obrigatório:", erro.message);
    } else if (erro instanceof IdadeInvalidaError) {
      console.log("Idade inválida:", erro.message);
    } else {
      throw erro;
    }
  }
}

testar({ nome: "Ana", idade: 25 });   // true
testar({ nome: "", idade: 25 });      // Campo obrigatório: ...
testar({ nome: "Beto", idade: 200 }); // Idade inválida: ...
