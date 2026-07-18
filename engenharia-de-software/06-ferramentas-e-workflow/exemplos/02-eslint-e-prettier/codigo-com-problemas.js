// Exemplo — código de propósito "sujo", para rodar o ESLint em cima e ver os avisos/erros
// Rode (depois de instalar eslint nesta pasta): npx eslint codigo-com-problemas.js

var nome = "Ana"; // no-var: deveria ser const/let
let idade = 25; // prefer-const: nunca é reatribuída, deveria ser const

function verificar(valor) {
  if (valor == "10") {
    // eqeqeq: deveria ser ===
    console.log("é dez");
  }
}

let naoUsada = 42; // no-unused-vars: declarada e nunca usada

verificar(idade);
