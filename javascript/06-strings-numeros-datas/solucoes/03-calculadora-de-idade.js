// Solução 03 — Calculadora de idade
//
// Raciocínio: a subtração simples de anos (anoAtual - anoNascimento) só está
// certa SE o aniversário deste ano já tiver ocorrido. Para checar isso,
// comparamos mês (e, em caso de empate no mês, o dia) de nascimento com o
// mês/dia atuais. Convertemos o mês recebido (1-12, formato humano) para o
// padrão do JS (0-11) só na hora de comparar com getMonth(), para não ter
// que lembrar da conversão em outros lugares do código.

function calcularIdade(anoNascimento, mesNascimento, diaNascimento) {
  const hoje = new Date();
  const mesNascimentoIndice = mesNascimento - 1; // ajusta para 0-11

  let idade = hoje.getFullYear() - anoNascimento;

  const aniversarioJaOcorreuEsteAno =
    hoje.getMonth() > mesNascimentoIndice ||
    (hoje.getMonth() === mesNascimentoIndice && hoje.getDate() >= diaNascimento);

  if (!aniversarioJaOcorreuEsteAno) {
    idade--;
  }

  return idade;
}

console.log(calcularIdade(2000, 8, 20));
console.log(calcularIdade(2000, 1, 10));
// Os resultados variam de acordo com a data atual real ao rodar o script.
