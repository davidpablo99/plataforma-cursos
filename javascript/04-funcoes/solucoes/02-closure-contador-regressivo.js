// Solução 02 — Closure: contador regressivo
//
// Raciocínio: "valor" precisa "sobreviver" entre uma chamada e outra da função
// retornada — por isso ele mora no escopo de criarContadorRegressivo, não
// dentro da função interna (se estivesse lá dentro, seria recriado do zero a
// cada chamada). A trava do zero é uma decisão simples ANTES de decrementar.

function criarContadorRegressivo(valorInicial) {
  let valor = valorInicial;

  return function () {
    if (valor > 0) {
      valor--;
    }
    return valor;
  };
}

const contagem = criarContadorRegressivo(3);
console.log(contagem()); // 2
console.log(contagem()); // 1
console.log(contagem()); // 0
console.log(contagem()); // 0
