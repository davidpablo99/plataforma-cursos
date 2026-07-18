// Solução 01 — Conversor de temperatura
//
// Raciocínio: a fórmula já está pronta no enunciado, então o trabalho aqui é
// só respeitar a ordem das operações e guardar os valores em variáveis com
// nomes claros — não precisamos de "let" porque nenhum valor muda depois de
// calculado (regra do módulo 02: const por padrão).

const celsius = 30;
const fahrenheit = celsius * (9 / 5) + 32;

console.log(`${celsius}°C equivale a ${fahrenheit}°F`);
// Saída: 30°C equivale a 86°F

// Teste com os outros casos trocando o valor de "celsius" para 0 e 100.
