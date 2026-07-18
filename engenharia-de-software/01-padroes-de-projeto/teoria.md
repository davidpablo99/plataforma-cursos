# Módulo 01 — Padrões de projeto (Design Patterns)

## Objetivo do módulo

Um **padrão de projeto** é uma solução testada e nomeada para um problema recorrente de organização de código — não é uma biblioteca, é um **vocabulário compartilhado** entre desenvolvedores ("isso aqui é um Observer") e um conjunto de soluções já validadas. Este módulo cobre o catálogo clássico (GoF — "Gang of Four") completo, adaptado para JavaScript, organizado nas três categorias tradicionais: **criacionais** (como objetos são criados), **estruturais** (como objetos se combinam) e **comportamentais** (como objetos se comunicam) — retomando closures (módulo 04), POO (módulo 07) e composição.

> Aviso importante antes de começar: conhecer todos esses padrões não significa usar todos eles o tempo todo. Um padrão aplicado onde não é necessário é **over-engineering** — complexidade paga sem benefício real. O objetivo deste módulo é reconhecer o problema que cada padrão resolve, para aplicá-lo quando (e só quando) esse problema aparecer de verdade no seu código.

## 1. As três categorias

| Categoria | Pergunta que resolve | Padrões neste módulo |
|---|---|---|
| **Criacionais** | Como criar objetos de forma flexível, sem acoplar o código à classe concreta? | Module, Singleton, Factory Method, Abstract Factory, Builder, Prototype |
| **Estruturais** | Como combinar objetos/classes em estruturas maiores, mantendo flexibilidade? | Adapter, Facade, Decorator, Proxy, Composite, Bridge, Flyweight |
| **Comportamentais** | Como objetos se comunicam e distribuem responsabilidades entre si? | Strategy, Observer, Command, Iterator, State, Template Method, Chain of Responsibility, Mediator, Memento, Visitor, Interpreter |

---

# Padrões Criacionais

## 2.1 Module Pattern — encapsulamento com closures

Antes de `class` com campos privados (módulo 07) existirem, closures já resolviam encapsulamento:

```js
const contadorModulo = (function () {
  let contador = 0; // privado, só acessível pelas funções abaixo

  function incrementar() {
    contador++;
    return contador;
  }

  function resetar() {
    contador = 0;
  }

  return { incrementar, resetar }; // só isso é exposto publicamente
})();

console.log(contadorModulo.incrementar()); // 1
console.log(contadorModulo.incrementar()); // 2
// contadorModulo.contador não existe — está "trancado" na closure
```

Hoje, para novo código, campos privados de classe (`#campo`, módulo 07) geralmente são preferíveis — mas o Module Pattern ainda aparece bastante em código legado e é a base conceitual do sistema de módulos ES (módulo 10).

## 2.2 Singleton — uma única instância compartilhada

Garante que só existe **uma** instância de algo em todo o programa (ex: uma conexão de configuração, um logger).

```js
class Configuracao {
  static #instancia;

  constructor() {
    if (Configuracao.#instancia) {
      return Configuracao.#instancia; // sempre devolve a MESMA instância
    }
    this.tema = "claro";
    this.idioma = "pt-BR";
    Configuracao.#instancia = this;
  }
}

const config1 = new Configuracao();
const config2 = new Configuracao();
config1.tema = "escuro";
console.log(config2.tema); // "escuro" — são o MESMO objeto
console.log(config1 === config2); // true
```

> Use com moderação: Singleton introduz **estado global implícito**, o que dificulta testes (módulo 03 deste curso (Testes Automatizados)) e cria acoplamento oculto entre partes do código que usam a mesma instância. Prefira passar dependências explicitamente quando possível (retomado no módulo 02 deste curso (Arquitetura de Software)).

## 2.3 Factory Method — centralizando a criação de objetos

Uma função (ou método) dedicada a **criar** objetos, escondendo a lógica de decisão de qual "tipo" criar:

```js
class NotificacaoEmail {
  enviar(mensagem) { return `Email enviado: ${mensagem}`; }
}
class NotificacaoSMS {
  enviar(mensagem) { return `SMS enviado: ${mensagem}`; }
}

function criarNotificacao(tipo) {
  switch (tipo) {
    case "email": return new NotificacaoEmail();
    case "sms": return new NotificacaoSMS();
    default: throw new Error(`Tipo de notificação desconhecido: ${tipo}`);
  }
}

const notificacao = criarNotificacao("email");
console.log(notificacao.enviar("Olá!")); // "Email enviado: Olá!"
```

Quem usa `criarNotificacao` não precisa saber quais classes existem por trás — só pede o "tipo" desejado. Isso facilita adicionar novos tipos sem alterar o código que **consome** a fábrica.

## 2.4 Abstract Factory — famílias de objetos relacionados

Enquanto o Factory Method cria **um** tipo de objeto, a Abstract Factory cria **famílias inteiras** de objetos relacionados, garantindo que eles sejam compatíveis entre si (ex: componentes visuais de um mesmo "tema").

```js
// Família "claro"
function criarBotaoClaro() { return { render: () => "[Botão claro]" }; }
function criarCaixaClaro() { return { render: () => "(Caixa clara)" }; }

// Família "escuro"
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

montarTela("escuro"); // [Botão escuro] (Caixa escura) — nunca mistura claro com escuro por engano
```

A diferença prática para o Factory Method: aqui garantimos que **todo um conjunto** de peças relacionadas (botão + caixa + ... do mesmo tema) seja criado de forma consistente, sem o risco de misturar peças de famílias diferentes.

## 2.5 Builder — construindo objetos complexos passo a passo

Quando um objeto tem **muitos** parâmetros opcionais, um constructor gigante (ou uma função com 8 parâmetros) fica difícil de ler e usar. O Builder monta o objeto em etapas encadeáveis:

```js
class RequisicaoHttpBuilder {
  #requisicao = { metodo: "GET", headers: {}, corpo: null };

  comMetodo(metodo) {
    this.#requisicao.metodo = metodo;
    return this; // retornar "this" permite encadear chamadas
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
    return { ...this.#requisicao }; // devolve uma cópia final, imutável (módulo 05)
  }
}

const requisicao = new RequisicaoHttpBuilder()
  .comMetodo("POST")
  .comHeader("Content-Type", "application/json")
  .comCorpo({ nome: "Ana" })
  .construir();

console.log(requisicao);
// { metodo: 'POST', headers: { 'Content-Type': 'application/json' }, corpo: { nome: 'Ana' } }
```

Cada método configura uma parte e retorna `this`, permitindo o encadeamento (*method chaining*) — o mesmo estilo fluente de `array.filter().map().reduce()` (módulo 05), aplicado à construção de um objeto em vez de transformação de dados.

## 2.6 Prototype — clonando objetos existentes como molde

Em vez de criar um objeto do zero, parte-se de um objeto "modelo" já configurado e clona-se, ajustando só o que muda. JavaScript tem suporte nativo a isso via protótipos (módulo 07) e `Object.create`/`structuredClone`:

```js
const inimigoBase = {
  vida: 100,
  velocidade: 5,
  atacar() { return `${this.tipo} ataca!`; },
};

function criarInimigo(tipo, ajustes = {}) {
  return { ...structuredClone(inimigoBase), tipo, ...ajustes };
}

const zumbi = criarInimigo("Zumbi");
const zumbiRapido = criarInimigo("Zumbi rápido", { velocidade: 15 });

console.log(zumbi.atacar());        // "Zumbi ataca!"
console.log(zumbiRapido.velocidade); // 15 — clonado e ajustado, sem recriar tudo do zero
```

Útil quando criar um objeto novo do zero é caro (muitas propriedades, configuração complexa) e a maioria das instâncias só varia em poucos detalhes a partir de um "modelo" comum.

---

# Padrões Estruturais

## 3.1 Adapter — traduzindo uma interface incompatível

Permite que um código que espera uma interface (formato de chamada) funcione com outra, sem alterar nenhum dos dois lados — só "traduzindo" entre eles.

```js
// API antiga de um serviço de pagamento (formato que já existe e não pode mudar)
class GatewayAntigo {
  processarPagamentoAntigo(valorEmCentavos) {
    return `Pago ${valorEmCentavos / 100} via gateway antigo`;
  }
}

// Nosso sistema espera um método chamado "cobrar(valor)" (em reais, não centavos)
class AdaptadorGatewayAntigo {
  #gateway = new GatewayAntigo();

  cobrar(valorEmReais) {
    const valorEmCentavos = Math.round(valorEmReais * 100);
    return this.#gateway.processarPagamentoAntigo(valorEmCentavos);
  }
}

const gateway = new AdaptadorGatewayAntigo();
console.log(gateway.cobrar(29.9)); // "Pago 29.9 via gateway antigo"
```

Muito comum ao integrar uma biblioteca de terceiros (módulo 10) cuja interface não bate com o resto do seu código — em vez de espalhar a "tradução" por toda parte, ela fica concentrada num único Adapter.

## 3.2 Facade — uma interface simples para um subsistema complexo

Esconde a complexidade de vários componentes internos atrás de uma interface única e simples de usar.

```js
class LeitorDeArquivo { ler(caminho) { return `conteúdo bruto de ${caminho}`; } }
class Parser { parsear(conteudo) { return { dados: conteudo, valido: true }; } }
class Validador { validar(dados) { return dados.valido; } }

// Fachada: esconde a orquestração dos 3 componentes acima
class ImportadorDeArquivo {
  #leitor = new LeitorDeArquivo();
  #parser = new Parser();
  #validador = new Validador();

  importar(caminho) {
    const conteudo = this.#leitor.ler(caminho);
    const dados = this.#parser.parsear(conteudo);
    if (!this.#validador.validar(dados)) throw new Error("Arquivo inválido");
    return dados;
  }
}

const importador = new ImportadorDeArquivo();
console.log(importador.importar("dados.csv")); // { dados: '...', valido: true }
```

Quem usa `ImportadorDeArquivo` não precisa saber que existem 3 classes por trás — só chama `importar()`. Reaproveita diretamente a ideia de camadas do módulo 02 deste curso (Arquitetura de Software: o controller de uma API é, na prática, uma Facade sobre a camada de serviço).

## 3.3 Decorator — adicionando comportamento sem alterar o original

Envolve (decora) um objeto/função original, adicionando comportamento extra sem modificar o código original:

```js
function comLog(funcaoOriginal) {
  return function (...args) {
    console.log(`Chamando com argumentos:`, args);
    const resultado = funcaoOriginal(...args);
    console.log(`Resultado:`, resultado);
    return resultado;
  };
}

function somar(a, b) {
  return a + b;
}

const somarComLog = comLog(somar);
somarComLog(2, 3);
// Chamando com argumentos: [ 2, 3 ]
// Resultado: 5
```

`somar` continua existindo, intocada — `comLog` só "embrulha" ela com comportamento extra. Esse padrão é usado o tempo todo em middlewares (curso Fullstack (Node.js e Backend)) e em bibliotecas de log/monitoramento.

## 3.4 Proxy — controlando acesso a um objeto

Um objeto "substituto" que controla o acesso a outro objeto — pode validar, logar, cachear ou adiar a criação do objeto real. JavaScript tem suporte nativo com `new Proxy(alvo, handlers)`:

```js
const usuario = { nome: "Ana", senha: "1234" };

const usuarioProtegido = new Proxy(usuario, {
  get(alvo, propriedade) {
    if (propriedade === "senha") {
      throw new Error("Acesso negado ao campo senha");
    }
    return alvo[propriedade];
  },
  set(alvo, propriedade, valor) {
    console.log(`Alterando ${propriedade} para ${valor}`);
    alvo[propriedade] = valor;
    return true;
  },
});

console.log(usuarioProtegido.nome); // "Ana"
usuarioProtegido.nome = "Beatriz";  // "Alterando nome para Beatriz"
try {
  console.log(usuarioProtegido.senha);
} catch (erro) {
  console.log(erro.message); // "Acesso negado ao campo senha"
}
```

Aplicações comuns: validação automática de propriedades, objetos "carregados sob demanda" (lazy loading, módulo 04 deste curso (Performance e Otimização)), e frameworks reativos (Vue 3 usa `Proxy` internamente para detectar mudanças de estado).

## 3.5 Composite — tratando um item e um grupo de itens da mesma forma

Permite montar estruturas em árvore (curso de Ciência da Computação (Estruturas de Dados Avançadas)) onde um objeto individual e um grupo de objetos são tratados com a **mesma interface** — muito usado para representar hierarquias como pastas/arquivos ou o próprio DOM (módulo 11).

```js
class Arquivo {
  constructor(nome, tamanho) {
    this.nome = nome;
    this.tamanho = tamanho;
  }
  calcularTamanho() {
    return this.tamanho;
  }
}

class Pasta {
  constructor(nome) {
    this.nome = nome;
    this.itens = [];
  }
  adicionar(item) {
    this.itens.push(item);
    return this;
  }
  calcularTamanho() {
    // não importa se cada item é um Arquivo ou outra Pasta — a chamada é igual
    return this.itens.reduce((total, item) => total + item.calcularTamanho(), 0);
  }
}

const documentos = new Pasta("Documentos")
  .adicionar(new Arquivo("cv.pdf", 200))
  .adicionar(
    new Pasta("Fotos").adicionar(new Arquivo("praia.jpg", 3000)).adicionar(new Arquivo("selfie.jpg", 1500))
  );

console.log(documentos.calcularTamanho()); // 4700 — soma recursiva, sem o código externo saber a profundidade
```

## 3.6 Bridge — separando abstração de implementação

Separa "o que" um objeto faz de "como" ele faz, permitindo que os dois lados evoluam de forma independente. Útil quando existem múltiplas variações em duas dimensões diferentes (ex: tipos de forma × tipos de renderização):

```js
// "Como" renderizar (implementação)
const renderizadorVetor = { desenhar: (forma) => `Desenhando ${forma} em vetor` };
const renderizadorRaster = { desenhar: (forma) => `Desenhando ${forma} em pixels` };

// "O que" desenhar (abstração), recebendo o renderizador por injeção de dependência (módulo 02 deste curso (Arquitetura de Software))
class Forma {
  constructor(nome, renderizador) {
    this.nome = nome;
    this.renderizador = renderizador;
  }
  desenhar() {
    return this.renderizador.desenhar(this.nome);
  }
}

const circuloVetor = new Forma("círculo", renderizadorVetor);
const circuloRaster = new Forma("círculo", renderizadorRaster);

console.log(circuloVetor.desenhar());  // "Desenhando círculo em vetor"
console.log(circuloRaster.desenhar()); // "Desenhando círculo em pixels"
```

Sem o Bridge, adicionar uma forma nova × um renderizador novo exigiria uma classe para cada combinação (`CirculoVetor`, `CirculoRaster`, `QuadradoVetor`...). Com o Bridge, formas e renderizadores crescem de forma independente.

## 3.7 Flyweight — compartilhando dados comuns para economizar memória

Quando muitos objetos compartilham a mesma parte de dados (o que muda pouco), essa parte é extraída e **compartilhada** entre todas as instâncias, em vez de duplicada — conecta diretamente com performance e memória (módulo 04 deste curso (Performance e Otimização)).

```js
const texturasCompartilhadas = new Map(); // cache dos dados "pesados" e repetidos

function obterTextura(tipo) {
  if (!texturasCompartilhadas.has(tipo)) {
    console.log(`Carregando textura pesada: ${tipo}`); // simula um carregamento caro
    texturasCompartilhadas.set(tipo, { tipo, dadosPesados: new Array(1000).fill(tipo) });
  }
  return texturasCompartilhadas.get(tipo);
}

function criarArvore(x, y) {
  return { x, y, textura: obterTextura("arvore") }; // reaproveita a MESMA textura sempre
}

const arvore1 = criarArvore(0, 0);
const arvore2 = criarArvore(10, 5);
console.log(arvore1.textura === arvore2.textura); // true — mesma referência, memória economizada
```

Aplicável quando há milhares de objetos parecidos (partículas, tiles de um jogo, ícones repetidos) e duplicar os dados "pesados" de cada um desperdiçaria memória.

---

# Padrões Comportamentais

## 4.1 Strategy — trocando algoritmos em tempo de execução

Já usamos esse padrão informalmente no módulo 04 (calculadora com objeto de operações)! Formalizando: encapsular várias formas de resolver o mesmo problema, e escolher qual usar dinamicamente.

```js
const estrategiasDeDesconto = {
  semDesconto: (valor) => valor,
  desconto10: (valor) => valor * 0.9,
  desconto20: (valor) => valor * 0.8,
};

function calcularPrecoFinal(valor, estrategia) {
  return estrategiasDeDesconto[estrategia](valor);
}

console.log(calcularPrecoFinal(100, "desconto20")); // 80
```

Em vez de um `if/else` gigante trocando de comportamento, a "estratégia" (função) é escolhida e passada de fora — isso é o que já vimos como higher-order function (módulo 04), só que agora nomeado formalmente e aplicado a um cenário de regras de negócio.

## 4.2 Observer — reagindo a eventos (a base do `addEventListener`!)

Um objeto (o "sujeito") mantém uma lista de "observadores" e os notifica quando algo acontece. É exatamente o modelo do módulo 11 (eventos do DOM) — mas pode ser implementado para qualquer parte do seu próprio código, não só DOM:

```js
class EmissorDeEventos {
  #ouvintes = {};

  on(evento, callback) {
    if (!this.#ouvintes[evento]) this.#ouvintes[evento] = [];
    this.#ouvintes[evento].push(callback);
  }

  emitir(evento, dado) {
    (this.#ouvintes[evento] || []).forEach((callback) => callback(dado));
  }
}

const pedidos = new EmissorDeEventos();

pedidos.on("novoPedido", (pedido) => console.log("Enviar email para:", pedido.cliente));
pedidos.on("novoPedido", (pedido) => console.log("Atualizar estoque para:", pedido.produto));

pedidos.emitir("novoPedido", { cliente: "Ana", produto: "Notebook" });
// Enviar email para: Ana
// Atualizar estoque para: Notebook
```

Esse padrão é a base de bibliotecas de eventos no Node (`EventEmitter`, usado no curso Fullstack (Node.js e Backend)) e de arquiteturas orientadas a eventos em sistemas maiores.

## 4.3 Command — transformando uma ação em objeto

Encapsula uma solicitação (com todos os dados necessários para executá-la) como um objeto — permitindo enfileirar, desfazer, ou logar ações de forma uniforme. Conecta diretamente com a Pilha do curso de Ciência da Computação (Estruturas de Dados Avançadas) para implementar undo/redo:

```js
class ComandoAdicionarItem {
  constructor(carrinho, item) {
    this.carrinho = carrinho;
    this.item = item;
  }
  executar() { this.carrinho.itens.push(this.item); }
  desfazer() { this.carrinho.itens.pop(); }
}

const carrinho = { itens: [] };
const historico = []; // pilha de comandos executados (curso de Ciência da Computação (Estruturas de Dados Avançadas))

function executarComando(comando) {
  comando.executar();
  historico.push(comando);
}

function desfazerUltimoComando() {
  const comando = historico.pop();
  if (comando) comando.desfazer();
}

executarComando(new ComandoAdicionarItem(carrinho, "Notebook"));
executarComando(new ComandoAdicionarItem(carrinho, "Mouse"));
console.log(carrinho.itens); // ["Notebook", "Mouse"]

desfazerUltimoComando();
console.log(carrinho.itens); // ["Notebook"]
```

## 4.4 Iterator — percorrendo uma coleção sem expor sua estrutura interna

Fornece uma forma padronizada de percorrer os itens de uma coleção, um de cada vez, sem que quem percorre precise saber como a coleção é organizada por dentro. JavaScript tem esse padrão **embutido na linguagem** através do protocolo `Symbol.iterator` — é o que faz `for...of` (módulo 03/05) funcionar:

```js
class ColecaoDePaginas {
  #paginas = [];

  adicionar(pagina) {
    this.#paginas.push(pagina);
    return this;
  }

  // Implementando o protocolo de iteração do JS
  [Symbol.iterator]() {
    let indice = 0;
    const paginas = this.#paginas;
    return {
      next() {
        if (indice < paginas.length) {
          return { value: paginas[indice++], done: false };
        }
        return { value: undefined, done: true };
      },
    };
  }
}

const livro = new ColecaoDePaginas().adicionar("Página 1").adicionar("Página 2").adicionar("Página 3");

for (const pagina of livro) {
  console.log(pagina); // funciona com for...of, exatamente como um array nativo!
}

console.log([...livro]); // spread também funciona: ["Página 1", "Página 2", "Página 3"]
```

Qualquer classe que implemente `[Symbol.iterator]` "ganha" suporte a `for...of`, spread (`...`) e desestruturação (módulo 05) automaticamente — é assim que arrays, strings, `Map` e `Set` (curso de Ciência da Computação (Estruturas de Dados Avançadas)) já funcionam nativamente.

## 4.5 State — mudando o comportamento conforme um estado interno

Permite que um objeto altere seu comportamento quando seu estado interno muda, parecendo até que ele "trocou de classe" — evita um `if/else`/`switch` gigante checando o estado atual toda vez.

```js
class EstadoPedidoCriado {
  avancar(pedido) { console.log("Pedido pago"); pedido.estado = new EstadoPedidoPago(); }
  cancelar(pedido) { console.log("Pedido cancelado"); pedido.estado = new EstadoPedidoCancelado(); }
}
class EstadoPedidoPago {
  avancar(pedido) { console.log("Pedido enviado"); pedido.estado = new EstadoPedidoEnviado(); }
  cancelar() { console.log("Não é possível cancelar um pedido já pago"); }
}
class EstadoPedidoEnviado {
  avancar() { console.log("Pedido já está no estágio final"); }
  cancelar() { console.log("Não é possível cancelar um pedido enviado"); }
}
class EstadoPedidoCancelado {
  avancar() { console.log("Pedido cancelado, não pode avançar"); }
  cancelar() { console.log("Pedido já está cancelado"); }
}

class Pedido {
  constructor() { this.estado = new EstadoPedidoCriado(); }
  avancar() { this.estado.avancar(this); }
  cancelar() { this.estado.cancelar(this); }
}

const pedido = new Pedido();
pedido.avancar();  // "Pedido pago"
pedido.avancar();  // "Pedido enviado"
pedido.cancelar(); // "Não é possível cancelar um pedido enviado"
```

Cada estado sabe para quais outros estados pode transicionar — a classe `Pedido` nunca precisa de um `if (this.estado === "pago")`; ela só delega para o objeto de estado atual.

## 4.6 Template Method — definindo o "esqueleto" de um algoritmo

Uma classe base define a sequência de passos de um algoritmo, deixando que subclasses (módulo 07) sobrescrevam **apenas** os passos específicos, sem poder mudar a ordem geral.

```js
class ProcessadorDeRelatorio {
  gerar() {
    const dados = this.buscarDados();       // passo específico da subclasse
    const formatado = this.formatar(dados);  // passo específico da subclasse
    return `--- Relatório ---\n${formatado}`; // parte fixa, igual para todos
  }
  buscarDados() { throw new Error("buscarDados deve ser implementado pela subclasse"); }
  formatar(dados) { throw new Error("formatar deve ser implementado pela subclasse"); }
}

class RelatorioDeVendas extends ProcessadorDeRelatorio {
  buscarDados() { return [100, 200, 150]; }
  formatar(dados) { return `Total de vendas: R$${dados.reduce((a, b) => a + b, 0)}`; }
}

console.log(new RelatorioDeVendas().gerar());
// --- Relatório ---
// Total de vendas: R$450
```

`gerar()` nunca muda entre relatórios diferentes — só `buscarDados`/`formatar` variam. Isso reaproveita diretamente herança (módulo 07), mas de forma mais restrita: a subclasse preenche "lacunas", não reescreve o fluxo inteiro.

## 4.7 Chain of Responsibility — uma corrente de possíveis responsáveis

Uma solicitação passa por uma corrente de "handlers"; cada um decide se trata a solicitação ou a repassa adiante. É exatamente o modelo dos **middlewares** do Express (curso Fullstack (Node.js e Backend))!

```js
function criarHandlerDeAutenticacao(proximo) {
  return function (requisicao) {
    if (!requisicao.token) return "Erro 401: sem token";
    return proximo(requisicao);
  };
}

function criarHandlerDeAutorizacao(proximo) {
  return function (requisicao) {
    if (!requisicao.ehAdmin) return "Erro 403: sem permissão";
    return proximo(requisicao);
  };
}

function handlerFinal(requisicao) {
  return `Acesso concedido para ${requisicao.usuario}`;
}

const cadeia = criarHandlerDeAutenticacao(criarHandlerDeAutorizacao(handlerFinal));

console.log(cadeia({ token: "abc", ehAdmin: true, usuario: "Ana" })); // "Acesso concedido para Ana"
console.log(cadeia({ ehAdmin: true, usuario: "Ana" }));               // "Erro 401: sem token"
console.log(cadeia({ token: "abc", ehAdmin: false }));                // "Erro 403: sem permissão"
```

Cada handler só se preocupa com sua própria responsabilidade e decide se "passa a bola" adiante — exatamente como o `next()` dos middlewares Express visto no curso Fullstack (Node.js e Backend).

## 4.8 Mediator — centralizando a comunicação entre objetos

Em vez de vários objetos se comunicarem diretamente entre si (criando uma teia de dependências), todos se comunicam através de um único "mediador" central.

```js
class TorreDeControle {
  #avioes = [];

  registrar(aviao) {
    this.#avioes.push(aviao);
    aviao.torre = this;
  }

  solicitarPouso(aviaoSolicitante) {
    const pistaLivre = this.#avioes.every((a) => a === aviaoSolicitante || !a.pousando);
    if (pistaLivre) {
      aviaoSolicitante.pousando = true;
      console.log(`${aviaoSolicitante.nome}: autorizado a pousar`);
    } else {
      console.log(`${aviaoSolicitante.nome}: aguarde, pista ocupada`);
    }
  }
}

class Aviao {
  constructor(nome) { this.nome = nome; this.pousando = false; }
  pedirPouso() { this.torre.solicitarPouso(this); }
}

const torre = new TorreDeControle();
const voo1 = new Aviao("Voo 101");
const voo2 = new Aviao("Voo 202");
torre.registrar(voo1);
torre.registrar(voo2);

voo1.pedirPouso(); // "Voo 101: autorizado a pousar"
voo2.pedirPouso(); // "Voo 202: aguarde, pista ocupada"
```

Os aviões nunca se comunicam diretamente entre si — só com a torre. Isso reduz o acoplamento (módulo 02 deste curso (Arquitetura de Software)): adicionar um terceiro avião não exige que os outros dois "saibam" que ele existe.

## 4.9 Memento — capturando e restaurando um estado anterior

Permite salvar o estado interno de um objeto para restaurá-lo depois, sem violar seu encapsulamento — a base de qualquer funcionalidade de "desfazer" mais robusta que o Command sozinho oferece.

```js
class Editor {
  #conteudo = "";

  digitar(texto) {
    this.#conteudo += texto;
  }

  obterConteudo() {
    return this.#conteudo;
  }

  salvarEstado() {
    return { conteudo: this.#conteudo }; // o "memento" — uma foto do estado atual
  }

  restaurarEstado(memento) {
    this.#conteudo = memento.conteudo;
  }
}

const editor = new Editor();
editor.digitar("Olá");
const checkpoint = editor.salvarEstado();

editor.digitar(", mundo!");
console.log(editor.obterConteudo()); // "Olá, mundo!"

editor.restaurarEstado(checkpoint);
console.log(editor.obterConteudo()); // "Olá" — voltou ao checkpoint salvo
```

Diferente do Command (que desfaz reexecutando a "ação inversa"), o Memento simplesmente guarda uma **fotografia completa** do estado — mais simples de implementar, porém mais custoso em memória se o estado for grande (relação direta com Flyweight, seção 3.7).

## 4.10 Visitor — adicionando operações novas sem alterar as classes existentes

Permite definir uma operação nova que atua sobre uma família de objetos, sem modificar as classes desses objetos — útil quando novas operações aparecem com frequência, mas os tipos de objeto são estáveis.

```js
class Circulo { constructor(raio) { this.raio = raio; } aceitar(visitante) { return visitante.visitarCirculo(this); } }
class Quadrado { constructor(lado) { this.lado = lado; } aceitar(visitante) { return visitante.visitarQuadrado(this); } }

const visitanteDeArea = {
  visitarCirculo: (c) => Math.PI * c.raio ** 2,
  visitarQuadrado: (q) => q.lado ** 2,
};

const visitanteDeDescricao = {
  visitarCirculo: (c) => `Círculo de raio ${c.raio}`,
  visitarQuadrado: (q) => `Quadrado de lado ${q.lado}`,
};

const formas = [new Circulo(5), new Quadrado(4)];

console.log(formas.map((forma) => forma.aceitar(visitanteDeArea)));       // [78.53..., 16]
console.log(formas.map((forma) => forma.aceitar(visitanteDeDescricao)));  // ["Círculo de raio 5", "Quadrado de lado 4"]
```

Adicionar uma operação nova (ex: `visitanteDeSerializacao`) não exige tocar em `Circulo`/`Quadrado` — só criar um novo objeto visitante. Em JS, esse padrão é usado com menos frequência que em linguagens fortemente tipadas (Java/C#), porque `.map()` com uma função simples já resolve boa parte desses casos — mas vale conhecer para bases de código orientadas a objetos mais tradicionais.

## 4.11 Interpreter — interpretando uma linguagem própria (visão rápida)

Define uma forma de interpretar frases de uma "linguagem" simples (uma gramática própria) — usado para construir pequenas calculadoras, motores de regras, ou DSLs (linguagens específicas de domínio). É o padrão mais raro no dia a dia; a maioria dos times usa uma biblioteca de parsing pronta em vez de implementar isso à mão.

```js
function interpretar(expressao) {
  const [a, operador, b] = expressao.split(" ");
  const numeroA = Number(a);
  const numeroB = Number(b);

  const operacoes = {
    "+": (x, y) => x + y,
    "-": (x, y) => x - y,
    "*": (x, y) => x * y,
  };

  return operacoes[operador](numeroA, numeroB);
}

console.log(interpretar("10 + 5")); // 15
console.log(interpretar("10 * 5")); // 50
```

Note que a base deste exemplo é, de novo, o Strategy (seção 4.1) — vários padrões comportamentais se apoiam uns nos outros.

## Resumo do módulo

**Criacionais** — como criar objetos:
- Module: encapsulamento via closures.
- Singleton: uma única instância compartilhada (cuidado com estado global).
- Factory Method: centraliza a criação de UM tipo de objeto.
- Abstract Factory: cria FAMÍLIAS inteiras de objetos compatíveis entre si.
- Builder: monta objetos complexos passo a passo, com chamadas encadeadas.
- Prototype: clona um objeto "molde" em vez de criar do zero.

**Estruturais** — como combinar objetos:
- Adapter: traduz uma interface incompatível para a que seu código espera.
- Facade: esconde a complexidade de vários componentes atrás de uma interface simples.
- Decorator: envolve algo original com comportamento extra, sem alterá-lo.
- Proxy: controla o acesso a um objeto (validação, cache, log).
- Composite: trata um item individual e um grupo da mesma forma (estrutura em árvore).
- Bridge: separa "o que" fazer de "como" fazer, permitindo evoluir os dois lados à parte.
- Flyweight: compartilha dados comuns entre muitos objetos para economizar memória.

**Comportamentais** — como objetos se comunicam:
- Strategy: troca algoritmos/comportamentos em tempo de execução.
- Observer: um sujeito notifica vários observadores (base do DOM e do Node `EventEmitter`).
- Command: transforma uma ação em objeto, permitindo desfazer/enfileirar.
- Iterator: percorre uma coleção sem expor sua estrutura interna (`Symbol.iterator`, base do `for...of`).
- State: muda o comportamento conforme um estado interno, sem `if/else` gigante.
- Template Method: define o esqueleto de um algoritmo, deixando passos específicos para subclasses.
- Chain of Responsibility: uma corrente de handlers, cada um decidindo tratar ou repassar (base dos middlewares).
- Mediator: centraliza a comunicação entre vários objetos, reduzindo acoplamento direto.
- Memento: salva e restaura o estado interno de um objeto sem violar encapsulamento.
- Visitor: adiciona operações novas sobre uma família de objetos, sem alterar essas classes.
- Interpreter: interpreta frases de uma linguagem/gramática própria simples.
