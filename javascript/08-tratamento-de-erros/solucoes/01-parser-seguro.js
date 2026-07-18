// Solução 01 — Parser seguro de JSON
//
// Raciocínio: JSON.parse é exatamente o tipo de operação que deve ficar
// dentro de um try/catch — ela recebe texto de fontes externas (arquivo,
// API, input do usuário) e pode falhar de formas totalmente esperadas. Em
// vez de deixar o erro "estourar" e derrubar o programa, a função devolve um
// valor neutro (null) que quem chamou pode checar.

function parseSeguro(texto) {
  try {
    return JSON.parse(texto);
  } catch (erro) {
    return null;
  }
}

console.log(parseSeguro('{"nome":"Ana"}')); // { nome: 'Ana' }
console.log(parseSeguro("{ inválido"));     // null
