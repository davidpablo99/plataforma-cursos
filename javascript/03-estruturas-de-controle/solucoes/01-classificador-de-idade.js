// Solução 01 — Classificador de idade
//
// Raciocínio: a ordem das comparações importa. Como cada "else if" só é
// avaliado se o anterior for falso, começamos pela condição mais restritiva
// (criança) e vamos "abrindo" — não precisamos escrever "idade >= 12 && idade
// <= 17" porque, ao chegar nesse else if, já sabemos que idade >= 12 (senão
// teria caído no primeiro if).

const idade = 15;

if (idade < 12) {
  console.log("criança");
} else if (idade < 18) {
  console.log("adolescente");
} else if (idade < 60) {
  console.log("adulto");
} else {
  console.log("idoso");
}
// Saída para idade=15: "adolescente"
