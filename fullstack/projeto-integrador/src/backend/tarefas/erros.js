// Erros customizados da camada de negócio (módulo 08), distinguíveis via instanceof
export class TarefaInvalidaError extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "TarefaInvalidaError";
  }
}

export class TarefaNaoEncontradaError extends Error {
  constructor(id) {
    super(`Tarefa com id ${id} não encontrada`);
    this.name = "TarefaNaoEncontradaError";
  }
}

const PRIORIDADES_VALIDAS = ["baixa", "media", "alta"];

export function validarDadosNovaTarefa(dados) {
  if (!dados.titulo || dados.titulo.trim().length === 0) {
    throw new TarefaInvalidaError("titulo é obrigatório");
  }
  if (dados.prioridade && !PRIORIDADES_VALIDAS.includes(dados.prioridade)) {
    throw new TarefaInvalidaError(`prioridade deve ser uma de: ${PRIORIDADES_VALIDAS.join(", ")}`);
  }
}
