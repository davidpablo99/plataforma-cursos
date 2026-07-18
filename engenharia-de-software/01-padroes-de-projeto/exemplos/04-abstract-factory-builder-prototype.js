// Exemplo 4 — Abstract Factory, Builder e Prototype (padrões criacionais)

// --- Abstract Factory: famílias de objetos relacionados ---
function criarBotaoClaro() { return { render: () => "[Botão claro]" }; }
function criarCaixaClaro() { return { render: () => "(Caixa clara)" }; }
function criarBotaoEscuro() { return { render: () => "[Botão escuro]" }; }
function criarCaixaEscuro() { return { render: () => "(Caixa escura)" }; }

const fabricasPorTema = {
  claro: { criarBotao: criarBotaoClaro, criarCaixa: criarCaixaClaro },
  escuro: { criarBotao: criarBotaoEscuro, criarCaixa: criarCaixaEscuro },
};

function criarFabricaDeTema(tema) {
  return fabricasPorTema[tema];
}

function montarTela(tema) {
  const fabrica = criarFabricaDeTema(tema);
  console.log(fabrica.criarBotao().render(), fabrica.criarCaixa().render());
}

montarTela("claro");  // [Botão claro] (Caixa clara)
montarTela("escuro"); // [Botão escuro] (Caixa escura)

// --- Builder: construindo objetos complexos passo a passo ---
class RequisicaoHttpBuilder {
  #requisicao = { metodo: "GET", headers: {}, corpo: null };

  comMetodo(metodo) {
    this.#requisicao.metodo = metodo;
    return this;
  }

  comHeader(chave, valor) {
    this.#requisicao.headers[chave] = valor;
    return this;
  }

  comCorpo(corpo) {
    this.#requisicao.corpo = corpo;
    return this;
  }

  construir() {
    return { ...this.#requisicao };
  }
}

const requisicao = new RequisicaoHttpBuilder()
  .comMetodo("POST")
  .comHeader("Content-Type", "application/json")
  .comCorpo({ nome: "Ana" })
  .construir();

console.log(requisicao);

// --- Prototype: clonando um "molde" em vez de criar do zero ---
// Object.create() é a implementação mais idiomática do Prototype em JS:
// usa a própria cadeia de protótipos (módulo 07) como mecanismo de "clonagem".
const inimigoBase = {
  vida: 100,
  velocidade: 5,
  atacar() { return `${this.tipo} ataca!`; },
};

function criarInimigo(tipo, ajustes = {}) {
  const inimigo = Object.create(inimigoBase); // "clona" via protótipo, não copia tudo
  inimigo.tipo = tipo;
  return Object.assign(inimigo, ajustes); // sobrescreve só o que for diferente
}

const zumbi = criarInimigo("Zumbi");
const zumbiRapido = criarInimigo("Zumbi rápido", { velocidade: 15 });

console.log(zumbi.atacar());               // "Zumbi ataca!" (método herdado do protótipo)
console.log(zumbi.velocidade);              // 5 (herdado de inimigoBase)
console.log(zumbiRapido.velocidade);        // 15 (propriedade própria, sobrescreve o herdado)
console.log(Object.getPrototypeOf(zumbi) === inimigoBase); // true

// Rode com: node 04-abstract-factory-builder-prototype.js
