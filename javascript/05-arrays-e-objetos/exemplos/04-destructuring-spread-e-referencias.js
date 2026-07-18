// Exemplo 4 — Desestruturação, spread e a armadilha de referências

// Desestruturação de array
const coordenadas = [10, 20, 30];
const [x, y, z] = coordenadas;
console.log(x, y, z); // 10 20 30

// Desestruturação de objeto (com renomeação)
const usuario = { nome: "Carlos", email: "carlos@email.com", idade: 30 };
const { nome, idade: idadeDoUsuario } = usuario;
console.log(nome, idadeDoUsuario); // "Carlos" 30

function exibirUsuario({ nome, idade }) {
  console.log(`${nome}, ${idade} anos`);
}
exibirUsuario(usuario); // "Carlos, 30 anos"

// Spread para combinar arrays e criar cópias
const a = [1, 2, 3];
const b = [4, 5, 6];
console.log([...a, ...b]); // [1,2,3,4,5,6]

// Spread em objeto (padrão de imutabilidade)
const usuarioAtualizado = { ...usuario, idade: 31 };
console.log(usuario);           // idade continua 30
console.log(usuarioAtualizado); // idade 31

// ARMADILHA: "=" não copia objeto/array, só copia a referência
const original = { valor: 1 };
const copiaErrada = original;
copiaErrada.valor = 2;
console.log("copiaErrada mudou original:", original.valor); // 2 (!)

const copiaCerta = { ...original };
copiaCerta.valor = 3;
console.log("copiaCerta NÃO mudou original:", original.valor); // continua 2

// Rode com: node 04-destructuring-spread-e-referencias.js
