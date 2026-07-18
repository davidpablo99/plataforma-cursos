// Solução 02 — FizzBuzz
//
// Raciocínio: o erro mais comum é testar "múltiplo de 3" antes de testar
// "múltiplo de 3 E de 5" — nesse caso o 15 nunca chegaria no FizzBuzz, porque
// o primeiro "if" (múltiplo de 3) já teria "roubado" o fluxo. A regra mais
// específica (E) deve vir primeiro.

for (let numero = 1; numero <= 30; numero++) {
  if (numero % 3 === 0 && numero % 5 === 0) {
    console.log("FizzBuzz");
  } else if (numero % 3 === 0) {
    console.log("Fizz");
  } else if (numero % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(numero);
  }
}
