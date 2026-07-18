// Exemplo 4 — Membros estáticos e composição

class Usuario {
  static quantidadeCriada = 0;

  constructor(nome) {
    this.nome = nome;
    Usuario.quantidadeCriada++;
  }

  static criarConvidado() {
    return new Usuario("Convidado");
  }
}

new Usuario("Ana");
new Usuario("Beto");
console.log(Usuario.quantidadeCriada); // 2

const convidado = Usuario.criarConvidado();
console.log(convidado.nome); // "Convidado"

// Composição: montar comportamento combinando "peças", em vez de herança profunda
const podeVoar = (obj) => ({ ...obj, voar: () => `${obj.nome} está voando` });
const podeNadar = (obj) => ({ ...obj, nadar: () => `${obj.nome} está nadando` });

let pato = { nome: "Pato" };
pato = podeVoar(pato);
pato = podeNadar(pato);

console.log(pato.voar());  // "Pato está voando"
console.log(pato.nadar()); // "Pato está nadando"

// Um peixe só "ganha" a capacidade de nadar, sem herdar nada relacionado a voar:
let peixe = podeNadar({ nome: "Peixe" });
console.log(peixe.nadar()); // "Peixe está nadando"
console.log(peixe.voar);    // undefined — peixe nunca teve essa "peça" composta

// Rode com: node 04-static-e-composicao.js
