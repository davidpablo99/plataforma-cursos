// Solução 04 — Corrigindo bugs de tipo
//
// Raciocínio: "quantidade1" e "quantidade2" são STRINGS (não numbers), então o
// operador "+" concatena em vez de somar ("10" + "5" = "105"). A correção é
// converter os dois valores para número ANTES de somar, usando Number(...).
// Esse é o bug de tipo mais comum ao trabalhar com dados vindos de formulários,
// APIs ou arquivos — tudo chega como texto por padrão.

const quantidade1 = "10";
const quantidade2 = "5";

const total = Number(quantidade1) + Number(quantidade2);

console.log(`O total é ${total}`);
// Saída: O total é 15
