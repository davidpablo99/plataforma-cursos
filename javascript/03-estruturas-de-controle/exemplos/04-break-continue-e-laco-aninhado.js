// Exemplo 4 — break, continue e laços aninhados

// break: interrompe o laço completamente
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;
  console.log(`break: ${i}`); // imprime 1, 2, 3, 4
}

// continue: pula só a volta atual, o laço continua
for (let i = 1; i <= 5; i++) {
  if (i % 2 === 0) continue;
  console.log(`continue: ${i}`); // imprime 1, 3, 5 (pares são pulados)
}

// Laço aninhado: revisitando a tabuada do módulo 01, agora em código de verdade
for (let n = 1; n <= 3; n++) {
  for (let contador = 1; contador <= 3; contador++) {
    console.log(`${n} x ${contador} = ${n * contador}`);
  }
}

// Rode com: node 04-break-continue-e-laco-aninhado.js
