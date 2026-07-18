// Solução 01 — Refatorando por coesão
//
// Raciocínio: cada função nova responde a uma pergunta diferente ("os dados
// são válidos?", "como formatar o nome?", "como persistir?", "como
// notificar?") — e "cadastrarUsuario" vira só uma sequência de passos NOMEADA,
// lida quase como uma lista do que acontece, sem misturar os detalhes de
// cada etapa. Isso também deixa cada função testável isoladamente (módulo 03 deste curso (Testes Automatizados)).

function validarDadosUsuario(dados) {
  if (!dados.nome || !dados.email) {
    throw new Error("Nome e email são obrigatórios");
  }
  if (!dados.email.includes("@")) {
    throw new Error("Email inválido");
  }
}

function formatarNome(nome) {
  return nome
    .trim()
    .split(" ")
    .map((palavra) => palavra.charAt(0).toUpperCase() + palavra.slice(1).toLowerCase())
    .join(" ");
}

function salvarUsuario(usuario) {
  console.log("Usuário salvo:", usuario);
  return usuario;
}

function enviarBoasVindas(email) {
  console.log(`Email de boas-vindas enviado para ${email}`);
}

function cadastrarUsuario(dados) {
  validarDadosUsuario(dados);
  const nomeFormatado = formatarNome(dados.nome);
  const usuario = { nome: nomeFormatado, email: dados.email, criadoEm: new Date() };
  salvarUsuario(usuario);
  enviarBoasVindas(dados.email);
  return usuario;
}

cadastrarUsuario({ nome: "  ana PAULA silva  ", email: "ana@email.com" });
