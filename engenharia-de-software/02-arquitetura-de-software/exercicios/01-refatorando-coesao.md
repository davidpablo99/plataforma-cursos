# Exercício 01 — Refatorando por coesão 🟡

## Enunciado

A função abaixo faz coisas demais numa única responsabilidade. Refatore-a em pelo menos 3 funções menores, cada uma com uma única responsabilidade, e uma função "orquestradora" que as chama em ordem.

```js
function cadastrarUsuario(dados) {
  // valida
  if (!dados.nome || !dados.email) {
    throw new Error("Nome e email são obrigatórios");
  }
  if (!dados.email.includes("@")) {
    throw new Error("Email inválido");
  }
  // formata
  const nomeFormatado = dados.nome.trim().split(" ").map(
    (palavra) => palavra.charAt(0).toUpperCase() + palavra.slice(1).toLowerCase()
  ).join(" ");
  // "salva" (simulado)
  const usuario = { nome: nomeFormatado, email: dados.email, criadoEm: new Date() };
  console.log("Usuário salvo:", usuario);
  // notifica
  console.log(`Email de boas-vindas enviado para ${dados.email}`);
  return usuario;
}
```

## Dica

Pense em pelo menos: `validarDadosUsuario`, `formatarNome`, `salvarUsuario`, `enviarBoasVindas` — e uma `cadastrarUsuario` final que só orquestra a ordem de chamadas.
