// Solução 03 — Retry automático com async/await
//
// Raciocínio: este exercício combina TRÊS módulos anteriores — loop (03),
// try/catch (08) e async/await (09). A ideia central é: dentro do try,
// tentamos retornar o resultado imediatamente se der certo (o "return" dentro
// do try encerra a função ali, sem passar pelas tentativas seguintes). Se
// der erro, o catch guarda esse erro e o loop continua para a próxima
// tentativa. Só se TODAS as tentativas falharem é que relançamos o último
// erro guardado, depois que o for termina.

function operacaoInstavel() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.7) {
        reject(new Error("Falha temporária"));
      } else {
        resolve("Sucesso!");
      }
    }, 300);
  });
}

async function comRetry(funcao, tentativasMaximas) {
  let ultimoErro;

  for (let tentativa = 1; tentativa <= tentativasMaximas; tentativa++) {
    try {
      const resultado = await funcao();
      console.log(`Sucesso na tentativa ${tentativa}`);
      return resultado;
    } catch (erro) {
      console.log(`Tentativa ${tentativa} falhou: ${erro.message}`);
      ultimoErro = erro;
    }
  }

  throw ultimoErro;
}

comRetry(operacaoInstavel, 5)
  .then((resultado) => console.log("Resultado final:", resultado))
  .catch((erro) => console.log("Todas as tentativas falharam:", erro.message));
