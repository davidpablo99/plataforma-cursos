# Módulo 04 — Performance e otimização

## Objetivo do módulo

Este módulo conecta complexidade algorítmica (curso de Ciência da Computação (Algoritmos e Complexidade)), DOM (módulo 11) e arquitetura (módulo 02 deste curso (Arquitetura de Software)) na prática de tornar aplicações **rápidas e responsivas**. A regra de ouro: **meça antes de otimizar** — otimizar sem medir é adivinhação, e frequentemente piora a legibilidade do código sem ganho real de velocidade.

## 1. A regra de ouro: meça antes de otimizar

```js
console.time("operacao");
// código a ser medido
console.timeEnd("operacao");
```

No navegador, a aba **Performance** do DevTools grava um "perfil" (profile) de tudo que acontece em um período — mostra exatamente quais funções consomem mais tempo. Em Node, `node --prof arquivo.js` gera um perfil similar. **Nunca otimize por intuição** — meça, identifique o gargalo real, e só então otimize essa parte específica.

## 2. Complexidade escondida em código real (revisão do curso de Ciência da Computação (Algoritmos e Complexidade))

```js
// Parece inofensivo, mas é O(n²): para cada pedido, percorre TODOS os clientes
function anexarNomeCliente(pedidos, clientes) {
  return pedidos.map((pedido) => {
    const cliente = clientes.find((c) => c.id === pedido.clienteId); // O(n) dentro de um O(n)
    return { ...pedido, nomeCliente: cliente?.nome };
  });
}

// O(n): pré-processa os clientes num Map (curso de Ciência da Computação (Estruturas de Dados Avançadas)) para busca O(1)
function anexarNomeClienteRapido(pedidos, clientes) {
  const clientesPorId = new Map(clientes.map((c) => [c.id, c]));
  return pedidos.map((pedido) => ({
    ...pedido,
    nomeCliente: clientesPorId.get(pedido.clienteId)?.nome,
  }));
}
```

Esse padrão — "for/map dentro de find/includes sobre os mesmos dados" — é a fonte mais comum de lentidão inesperada em aplicações reais, especialmente quando as listas crescem em produção (funcionava rápido com 50 registros de teste, fica lento com 50 mil em produção).

## 3. Memoização em funções puras (revisão do curso de Ciência da Computação (Algoritmos e Complexidade))

```js
function memoizar(funcao) {
  const cache = new Map();
  return function (...args) {
    const chave = JSON.stringify(args);
    if (cache.has(chave)) return cache.get(chave);
    const resultado = funcao(...args);
    cache.set(chave, resultado);
    return resultado;
  };
}

function calculoPesado(n) {
  let resultado = 0;
  for (let i = 0; i < 1_000_000; i++) resultado += Math.sqrt(i) * n;
  return resultado;
}

const calculoPesadoMemoizado = memoizar(calculoPesado);
calculoPesadoMemoizado(5); // demora
calculoPesadoMemoizado(5); // instantâneo — veio do cache
```

Memoização só é segura para **funções puras** (módulo 04) — se o resultado depender de algo além dos argumentos (hora atual, estado externo mutável), o cache retornaria respostas desatualizadas/erradas.

## 4. Debounce e throttle — controlando a frequência de execução

Usados quando um evento dispara **rápido demais** (digitação, scroll, resize) e rodar uma função pesada a cada disparo trava a interface.

**Debounce**: só executa depois que o evento **parou** de disparar por um tempo (ex: busca em tempo real — só busca quando o usuário parou de digitar):

```js
function debounce(funcao, atraso) {
  let temporizador;
  return function (...args) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcao(...args), atraso);
  };
}

const buscarComDebounce = debounce((termo) => {
  console.log("Buscando:", termo);
}, 300);

// Chamado a cada tecla digitada, mas só "busca" 300ms depois da ÚLTIMA tecla
campoBusca.addEventListener("input", (e) => buscarComDebounce(e.target.value));
```

**Throttle**: executa no máximo **uma vez a cada X ms**, não importa quantas vezes o evento dispare (ex: evento de scroll):

```js
function throttle(funcao, intervalo) {
  let podeExecutar = true;
  return function (...args) {
    if (!podeExecutar) return;
    funcao(...args);
    podeExecutar = false;
    setTimeout(() => { podeExecutar = true; }, intervalo);
  };
}

window.addEventListener("scroll", throttle(() => {
  console.log("Posição do scroll:", window.scrollY);
}, 200));
```

## 5. Performance no DOM (conectando com o módulo 11)

Mexer no DOM é uma das operações mais caras em uma aplicação web — cada alteração pode disparar recálculo de layout (*reflow*) e repintura da tela (*repaint*).

```js
// LENTO: mexe no DOM 1000 vezes, uma por item
for (let i = 0; i < 1000; i++) {
  const li = document.createElement("li");
  li.textContent = `Item ${i}`;
  lista.appendChild(li); // o navegador pode re-renderizar a cada chamada
}

// RÁPIDO: monta tudo em memória, mexe no DOM UMA vez só
const fragmento = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
  const li = document.createElement("li");
  li.textContent = `Item ${i}`;
  fragmento.appendChild(li); // fragmento não está na página, isso é "de graça"
}
lista.appendChild(fragmento); // uma única inserção real no DOM
```

`DocumentFragment` é um "container temporário" fora da árvore real da página — mexer nele não custa nada em termos de reflow/repaint; só a inserção final na página tem esse custo, e ela acontece uma única vez.

## 6. Lazy loading — carregando só o que é necessário, quando é necessário

```js
// Import dinâmico: só carrega o módulo quando a função é chamada, não no início
async function abrirGraficoAvancado() {
  const { renderizarGrafico } = await import("./grafico-avancado.js");
  renderizarGrafico();
}
```

Aplicado a imagens: `<img loading="lazy" src="...">` — o navegador só carrega a imagem quando ela está prestes a entrar na tela, em vez de carregar tudo de uma vez ao abrir a página.

## 7. Vazamento de memória (memory leaks) — o papel das closures

JavaScript tem **garbage collector** (coletor de lixo) automático — objetos sem nenhuma referência são liberados da memória sozinhos. O problema acontece quando uma referência é mantida **sem querer**, impedindo a liberação:

```js
// Vazamento: o listener mantém uma referência ao elemento e a closure guarda "dadosGrandes" para sempre
function configurarBotao(elemento) {
  const dadosGrandes = new Array(1_000_000).fill("x"); // ocupa bastante memória

  elemento.addEventListener("click", () => {
    console.log(dadosGrandes.length); // a closure "prende" dadosGrandes na memória enquanto o listener existir
  });
}

// Se o elemento for removido da página SEM remover o listener antes,
// em navegadores mais antigos isso podia manter tudo na memória indefinidamente.
// Boa prática: sempre remova listeners de elementos removidos dinamicamente,
// ou use AbortController para desconectar todos de uma vez:
const controlador = new AbortController();
elemento.addEventListener("click", handler, { signal: controlador.signal });
// controlador.abort(); // remove o listener quando não for mais necessário
```

## 8. Regras práticas de otimização (resumo aplicado)

1. Meça antes de otimizar (`console.time`, DevTools Performance).
2. Procure por O(n²) escondido em `.map()`/`.filter()` chamando `.find()`/`.includes()` sobre os mesmos dados — troque por `Map`/`Set` (curso de Ciência da Computação (Estruturas de Dados Avançadas)).
3. Memoize funções puras e caras de recalcular.
4. Use debounce para "esperar o usuário parar" e throttle para "limitar a frequência".
5. Agrupe alterações no DOM (`DocumentFragment`, ou frameworks que já fazem isso automaticamente).
6. Carregue sob demanda (lazy loading) o que não é necessário imediatamente.
7. Cuide de closures que prendem referências grandes desnecessariamente.

## Resumo do módulo

- Meça antes de otimizar — `console.time`, DevTools Performance, `node --prof`.
- O(n²) escondido em métodos encadeados sobre os mesmos dados é o vilão mais comum — resolva com `Map`/`Set`.
- Memoização acelera funções puras caras, à custa de memória de cache.
- Debounce espera o evento parar; throttle limita a frequência de execução.
- Agrupar mudanças no DOM (`DocumentFragment`) evita múltiplos reflows/repaints.
- Lazy loading carrega código/imagens só quando necessário.
- Closures podem causar vazamento de memória se prenderem referências grandes sem necessidade.
