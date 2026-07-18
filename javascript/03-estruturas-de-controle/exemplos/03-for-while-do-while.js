// Exemplo 3 — for, while e do...while

// for: usado quando sabemos quantas repetições vamos fazer
for (let i = 0; i < 5; i++) {
  console.log(`for: ${i}`);
}

// while: usado quando dependemos de uma condição, sem saber quantas voltas de antemão
let saldo = 100;
let mes = 0;
while (saldo > 0) {
  saldo -= 30;
  mes++;
}
console.log(`while: levou ${mes} meses para o saldo zerar (ou ficar negativo)`);

// do...while: roda pelo menos uma vez, mesmo que a condição já comece falsa
let tentativas = 0;
do {
  tentativas++;
  console.log(`do-while: tentativa ${tentativas}`);
} while (tentativas < 3);

// Comparação: um "while" com condição já falsa nunca entra no bloco...
let x = 10;
while (x < 5) {
  console.log("isso nunca aparece");
}
// ...mas um "do-while" com a MESMA condição roda uma vez antes de checar:
let y = 10;
do {
  console.log("do-while roda pelo menos uma vez, mesmo com condição falsa");
} while (y < 5);

// Rode com: node 03-for-while-do-while.js
