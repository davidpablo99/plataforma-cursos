// Exemplo 1 — Variáveis e tipos primitivos

const nome = "Ana";        // string
let idade = 25;            // number
const ativo = true;        // boolean
let endereco;               // undefined (declarada, sem valor)
const observacao = null;    // null (vazio de propósito)

console.log(typeof nome);       // string
console.log(typeof idade);      // number
console.log(typeof ativo);      // boolean
console.log(typeof endereco);   // undefined
console.log(typeof observacao); // object (pegadinha histórica do JS)

// const impede reatribuição — descomente a linha abaixo para ver o erro:
// nome = "Outro nome"; // TypeError: Assignment to constant variable.

// let permite reatribuir:
idade = 26;
console.log(idade); // 26

// Rode com: node 01-variaveis-e-tipos.js
