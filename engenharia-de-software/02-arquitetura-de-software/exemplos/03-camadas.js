// Exemplo 3 — Separação em camadas (repositório / serviço)

// Camada de dados: só sabe buscar/salvar, não conhece regra de negócio nenhuma
class UsuarioRepositorio {
  #usuarios = new Map([[1, { id: 1, nome: "Ana", ativo: false }]]); // "banco" em memória

  async buscarPorId(id) {
    return this.#usuarios.get(id) ?? null;
  }

  async salvar(usuario) {
    this.#usuarios.set(usuario.id, usuario);
  }
}

// Camada de serviço: regra de negócio, não sabe COMO os dados são persistidos
class UsuarioServico {
  constructor(repositorio) {
    this.repositorio = repositorio; // injeção de dependência (exemplo 02)
  }

  async ativarConta(id) {
    const usuario = await this.repositorio.buscarPorId(id);
    if (!usuario) throw new Error("Usuário não encontrado");
    usuario.ativo = true;
    await this.repositorio.salvar(usuario);
    return usuario;
  }
}

async function main() {
  const repositorio = new UsuarioRepositorio();
  const servico = new UsuarioServico(repositorio);

  const usuarioAtivado = await servico.ativarConta(1);
  console.log(usuarioAtivado); // { id: 1, nome: 'Ana', ativo: true }

  try {
    await servico.ativarConta(999);
  } catch (erro) {
    console.log("Erro esperado:", erro.message);
  }
}

main();

// Rode com: node 03-camadas.js
// Se amanhã trocarmos UsuarioRepositorio por uma versão que usa um banco de
// dados real, UsuarioServico NÃO precisa mudar nada — só precisa continuar
// recebendo algo com os métodos buscarPorId/salvar.
