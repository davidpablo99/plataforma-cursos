// Solução 05 — Validador de acesso
//
// Raciocínio: uma expressão lógica (&&, ||, !) já produz um valor true/false
// por si só — não precisamos de "if (idade >= 18) { podeAcessar = true } else..."
// Isso é mais direto e evita repetição (esse princípio de "deixar a expressão
// falar por si" vai aparecer bastante no curso de Engenharia de Software (Clean Code e Boas Práticas)).

const idade = 20;
const possuiCadastro = true;
const aceitouTermos = false;

const podeAcessar = idade >= 18 && possuiCadastro && aceitouTermos;
console.log(podeAcessar); // false (aceitouTermos é false)

const precisaDeAjuda = !possuiCadastro || !aceitouTermos;
console.log(precisaDeAjuda); // true (não aceitou os termos)

// Teste de mesa mental para o caso (idade=20, possuiCadastro=false, aceitouTermos=true):
// podeAcessar = true && false && true = false
// precisaDeAjuda = !false || !true = true || false = true
