// Exemplo 1 — try/catch/finally e throw

try {
  const resultado = JSON.parse("{ json inválido");
  console.log(resultado);
} catch (erro) {
  console.log("Algo deu errado:", erro.message);
} finally {
  console.log("Isso roda sempre, deu erro ou não.");
}

function dividir(a, b) {
  if (b === 0) {
    throw new Error("Não é possível dividir por zero");
  }
  return a / b;
}

try {
  console.log(dividir(10, 2)); // 5
  console.log(dividir(10, 0)); // nunca chega aqui
} catch (erro) {
  console.log(erro.message); // "Não é possível dividir por zero"
}

// Rode com: node 01-try-catch-finally.js
