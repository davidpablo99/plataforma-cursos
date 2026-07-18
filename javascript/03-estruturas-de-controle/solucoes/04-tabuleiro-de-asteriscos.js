// Solução 04 — Tabuleiro de asteriscos
//
// Raciocínio: o laço de fora decide QUANTAS LINHAS existem; o laço de dentro
// decide QUANTOS CARACTERES tem em cada linha. A diferença entre o quadrado e
// o triângulo é só o limite do laço interno: fixo em "n" (quadrado) ou
// variável, igual ao índice da linha atual (triângulo).

const n = 4;

// Quadrado n x n
for (let linha = 1; linha <= n; linha++) {
  let linhaTexto = "";
  for (let coluna = 1; coluna <= n; coluna++) {
    linhaTexto += "*";
  }
  console.log(linhaTexto);
}

console.log("---");

// Triângulo: a linha "i" tem "i" asteriscos
for (let linha = 1; linha <= n; linha++) {
  let linhaTexto = "";
  for (let coluna = 1; coluna <= linha; coluna++) {
    linhaTexto += "*";
  }
  console.log(linhaTexto);
}
