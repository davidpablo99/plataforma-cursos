// Exemplo 2 — Factory e Strategy

class NotificacaoEmail {
  enviar(mensagem) { return `Email enviado: ${mensagem}`; }
}
class NotificacaoSMS {
  enviar(mensagem) { return `SMS enviado: ${mensagem}`; }
}

function criarNotificacao(tipo) {
  switch (tipo) {
    case "email": return new NotificacaoEmail();
    case "sms": return new NotificacaoSMS();
    default: throw new Error(`Tipo de notificação desconhecido: ${tipo}`);
  }
}

console.log(criarNotificacao("email").enviar("Olá!")); // "Email enviado: Olá!"
console.log(criarNotificacao("sms").enviar("Olá!"));   // "SMS enviado: Olá!"

// Strategy: trocar o "algoritmo" de cálculo de desconto em tempo de execução
const estrategiasDeDesconto = {
  semDesconto: (valor) => valor,
  desconto10: (valor) => valor * 0.9,
  desconto20: (valor) => valor * 0.8,
};

function calcularPrecoFinal(valor, estrategia) {
  return estrategiasDeDesconto[estrategia](valor);
}

console.log(calcularPrecoFinal(100, "semDesconto")); // 100
console.log(calcularPrecoFinal(100, "desconto20"));  // 80

// Rode com: node 02-factory-e-strategy.js
