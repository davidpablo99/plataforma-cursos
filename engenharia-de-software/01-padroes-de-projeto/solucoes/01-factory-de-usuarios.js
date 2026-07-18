// Solução 01 — Factory de usuários

class UsuarioComum {
  constructor(nome) {
    this.nome = nome;
    this.permissoes = ["ler"];
  }
}

class UsuarioAdmin {
  constructor(nome) {
    this.nome = nome;
    this.permissoes = ["ler", "escrever", "deletar"];
  }
}

function criarUsuario(nome, tipo) {
  switch (tipo) {
    case "comum": return new UsuarioComum(nome);
    case "admin": return new UsuarioAdmin(nome);
    default: throw new Error(`Tipo de usuário desconhecido: ${tipo}`);
  }
}

const ana = criarUsuario("Ana", "comum");
const beto = criarUsuario("Beto", "admin");

console.log(ana.permissoes);  // ["ler"]
console.log(beto.permissoes); // ["ler", "escrever", "deletar"]

// Reflexão: quem CHAMA criarUsuario("Carla", "moderador") não muda nada no
// seu próprio código além do argumento — a fábrica é o ÚNICO lugar que
// precisa conhecer a nova classe UsuarioModerador e adicionar um novo "case".
// Esse isolamento é o que o Factory entrega: o código consumidor fica
// protegido de mudanças na lógica de criação.
