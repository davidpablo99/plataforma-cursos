// Solução 03 — Verificador de número primo
//
// Raciocínio: em vez de checar TODOS os divisores possíveis, assumimos que o
// número É primo (ehPrimo = true) e só mudamos para false se encontrarmos uma
// prova em contrário (um divisor). Assim que achamos um divisor, usamos break
// para parar de procurar — não faz sentido continuar testando depois de já
// termos a resposta.

const n = 10;
let ehPrimo = n > 1; // por definição, números <= 1 não são primos

for (let i = 2; i < n; i++) {
  if (n % i === 0) {
    ehPrimo = false;
    break;
  }
}

console.log(ehPrimo ? `${n} é primo` : `${n} não é primo`);
// Saída para n=10: "10 não é primo"
