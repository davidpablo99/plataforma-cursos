// Exemplo 2 — Efeitos colaterais inesperados e guard clauses

const usuarios = [{ nome: "Beto" }, { nome: "Ana" }, { nome: "Carla" }];

// PERIGOSO: sort() muta o array original
function ordenarUsuariosPerigoso(lista) {
  return lista.sort((a, b) => a.nome.localeCompare(b.nome));
}

const copiaParaTestarMutacao = [...usuarios];
ordenarUsuariosPerigoso(copiaParaTestarMutacao);
console.log("array original foi alterado:", copiaParaTestarMutacao);

// SEGURO: não muta o array recebido
function ordenarUsuarios(lista) {
  return [...lista].sort((a, b) => a.nome.localeCompare(b.nome));
}

const original = [{ nome: "Beto" }, { nome: "Ana" }];
const ordenado = ordenarUsuarios(original);
console.log("original intacto:", original);
console.log("nova lista ordenada:", ordenado);

// Guard clauses: reduzindo aninhamento
function processarAninhado(usuario) {
  if (usuario) {
    if (usuario.ativo) {
      if (usuario.permissoes.includes("admin")) {
        return "Acesso concedido";
      } else {
        return "Sem permissão";
      }
    } else {
      return "Usuário inativo";
    }
  } else {
    return "Usuário não encontrado";
  }
}

function processarComGuardClauses(usuario) {
  if (!usuario) return "Usuário não encontrado";
  if (!usuario.ativo) return "Usuário inativo";
  if (!usuario.permissoes.includes("admin")) return "Sem permissão";
  return "Acesso concedido";
}

console.log(processarComGuardClauses({ ativo: true, permissoes: ["admin"] })); // "Acesso concedido"
console.log(processarComGuardClauses(null)); // "Usuário não encontrado"

// Rode com: node 02-efeitos-colaterais-e-guard-clauses.js
