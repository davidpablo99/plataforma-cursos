// Exemplo 3 — Closures

function criarContador() {
  let contador = 0; // essa variável "vive" dentro da closure

  return function () {
    contador++;
    return contador;
  };
}

const contar = criarContador();
console.log(contar()); // 1
console.log(contar()); // 2
console.log(contar()); // 3

// Cada chamada de criarContador() cria uma closure INDEPENDENTE:
const outroContador = criarContador();
console.log(outroContador()); // 1 (não continua de onde "contar" parou)
console.log(contar());        // 4 (o primeiro contador continua o dele)

// Aplicação prática: estado privado (ninguém de fora pode "invadir" e mudar
// o contador diretamente, só através da função retornada)
function criarCarteira(saldoInicial) {
  let saldo = saldoInicial;

  return {
    depositar(valor) {
      saldo += valor;
      return saldo;
    },
    sacar(valor) {
      if (valor > saldo) {
        console.log("saldo insuficiente");
        return saldo;
      }
      saldo -= valor;
      return saldo;
    },
    consultarSaldo() {
      return saldo;
    },
  };
}

const carteira = criarCarteira(100);
console.log(carteira.depositar(50));    // 150
console.log(carteira.sacar(30));        // 120
console.log(carteira.consultarSaldo()); // 120
// Não existe forma de acessar "saldo" diretamente de fora — só pelos métodos.

// Rode com: node 03-closures.js
