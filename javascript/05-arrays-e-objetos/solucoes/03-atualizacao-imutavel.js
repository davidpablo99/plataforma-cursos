// Solução 03 — Atualização imutável

const usuario = {
  nome: "Beatriz",
  idade: 28,
  endereco: { cidade: "Recife", estado: "PE" },
};

const usuarioAniversario = { ...usuario, idade: usuario.idade + 1 };

console.log("usuario.idade continua", usuario.idade);                     // 28
console.log("usuarioAniversario.idade é", usuarioAniversario.idade);       // 29
console.log(
  "usuario.endereco === usuarioAniversario.endereco ->",
  usuario.endereco === usuarioAniversario.endereco
); // true

// Por quê: o spread (...usuario) faz uma cópia RASA (shallow copy) — ele copia
// o primeiro "nível" do objeto (nome, idade, endereco), mas o VALOR da chave
// "endereco" é uma referência para outro objeto, e essa referência é copiada
// tal como está, não o objeto interno. Ou seja, "endereco" nos dois objetos
// aponta para o MESMO objeto na memória. Se eu fizer
// usuarioAniversario.endereco.cidade = "Olinda", o "usuario.endereco.cidade"
// também mudaria — essa é a armadilha da cópia rasa. Para copiar de verdade
// todos os níveis, seria preciso um "deep clone" (ex: structuredClone(usuario)).
