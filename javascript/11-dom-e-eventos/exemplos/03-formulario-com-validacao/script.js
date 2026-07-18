// Exemplo 3 — Formulário com validação e preventDefault
// Abra index.html no navegador para ver funcionando.

const formulario = document.querySelector("#form-cadastro");
const mensagem = document.querySelector("#mensagem");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede o recarregamento padrão da página

  const nome = document.querySelector("#campo-nome").value.trim();
  const email = document.querySelector("#campo-email").value.trim();

  if (!nome || !email) {
    mensagem.textContent = "Preencha todos os campos.";
    mensagem.style.color = "red";
    return;
  }

  if (!email.includes("@")) {
    mensagem.textContent = "Email inválido.";
    mensagem.style.color = "red";
    return;
  }

  mensagem.textContent = `Cadastro de ${nome} realizado com sucesso!`;
  mensagem.style.color = "green";
  formulario.reset();
});
