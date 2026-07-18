# Módulo 11 — DOM e eventos

## Objetivo do módulo

Voltamos ao navegador (módulo 00, seção 5). O **DOM** (Document Object Model) é a representação da página HTML como uma estrutura de objetos que o JavaScript pode ler e modificar. Este módulo ensina a manipular páginas web e reagir a ações do usuário (clique, digitação, envio de formulário).

## 1. O que é o DOM

Quando o navegador carrega um HTML, ele constrói uma árvore de objetos na memória — cada tag vira um "nó". JavaScript pode acessar e modificar essa árvore através do objeto global `document`.

```html
<body>
  <h1 id="titulo">Olá!</h1>
  <button id="botao">Clique aqui</button>
</body>
```

```js
console.log(document.title); // título da aba
console.log(document.body);  // o elemento <body> inteiro
```

## 2. Selecionando elementos

```js
const titulo = document.getElementById("titulo");           // por id
const botoes = document.getElementsByClassName("botao-cta"); // por classe (retorna coleção "viva")
const paragrafos = document.getElementsByTagName("p");        // por tag

// Forma moderna e recomendada — aceita qualquer seletor CSS:
const tituloModerno = document.querySelector("#titulo");       // primeiro que combinar
const todosOsBotoes = document.querySelectorAll(".botao-cta"); // TODOS que combinarem (NodeList)
```

`querySelector`/`querySelectorAll` são preferíveis por aceitarem **qualquer seletor CSS** (`.classe`, `#id`, `div > p`, `[data-tipo="x"]`), sendo mais flexíveis que os métodos antigos.

## 3. Lendo e alterando conteúdo

```js
const titulo = document.querySelector("#titulo");

console.log(titulo.textContent); // "Olá!" — texto puro, sem interpretar HTML
titulo.textContent = "Novo título"; // altera o texto

titulo.innerHTML = "Título <strong>em negrito</strong>"; // interpreta HTML dentro
```

> **Cuidado com `innerHTML`**: se o conteúdo vier de um usuário (não confiável), usar `innerHTML` diretamente permite injeção de HTML/script malicioso (XSS). Prefira `textContent` para texto puro, e só use `innerHTML` com conteúdo controlado/higienizado.

## 4. Alterando estilos e classes

```js
const titulo = document.querySelector("#titulo");

titulo.style.color = "blue";          // altera estilo inline diretamente
titulo.style.fontSize = "24px";

titulo.classList.add("destaque");     // adiciona uma classe CSS
titulo.classList.remove("destaque");  // remove
titulo.classList.toggle("destaque");  // adiciona se não tiver, remove se tiver
titulo.classList.contains("destaque"); // true/false
```

> Preferir `classList` a `style` direto sempre que possível — mantém a aparência definida no CSS, e o JS só liga/desliga "interruptores" (classes), separando responsabilidade (JS decide *quando*, CSS decide *como*).

## 5. Criando e removendo elementos

```js
const novaLi = document.createElement("li");
novaLi.textContent = "Novo item";

const lista = document.querySelector("#lista");
lista.appendChild(novaLi);       // adiciona no fim
lista.removeChild(novaLi);       // remove
novaLi.remove();                 // forma moderna de remover, sem precisar do "pai"
```

## 6. Eventos — reagindo a ações do usuário

```js
const botao = document.querySelector("#botao");

botao.addEventListener("click", function (evento) {
  console.log("Botão clicado!");
  console.log(evento.target); // o elemento que disparou o evento
});
```

Eventos comuns: `click`, `input` (a cada tecla digitada), `change` (quando o valor muda e perde o foco), `submit` (envio de formulário), `keydown`/`keyup`, `mouseenter`/`mouseleave`, `load` (página carregada).

### Removendo um listener

```js
function handleClick() {
  console.log("clicado");
}
botao.addEventListener("click", handleClick);
botao.removeEventListener("click", handleClick); // só funciona se a função for nomeada, não anônima
```

## 7. `preventDefault` — controlando o comportamento padrão

```js
const formulario = document.querySelector("#form-cadastro");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede o recarregamento padrão da página ao enviar o form
  console.log("Formulário interceptado, processando com JS");
});
```

## 8. Event delegation (delegação de eventos)

Em vez de adicionar um listener em **cada** item de uma lista (que pode crescer dinamicamente), adiciona-se **um único listener no elemento pai**, e se verifica qual filho foi clicado através de `evento.target`:

```js
const lista = document.querySelector("#lista");

lista.addEventListener("click", function (evento) {
  if (evento.target.tagName === "LI") {
    console.log("Item clicado:", evento.target.textContent);
  }
});
// Funciona até para itens de <li> ADICIONADOS DEPOIS deste listener ser criado!
```

Isso é mais eficiente (um listener em vez de N) e funciona automaticamente para elementos criados dinamicamente depois — muito usado em listas, tabelas e menus.

## 9. Trabalhando com formulários

```js
const formulario = document.querySelector("#form-cadastro");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.querySelector("#campo-nome").value;
  const email = document.querySelector("#campo-email").value;

  if (!nome || !email) {
    console.log("Preencha todos os campos");
    return;
  }

  console.log({ nome, email });
});
```

`.value` lê o conteúdo digitado num `<input>`. Validações de formulário seguem o mesmo princípio do módulo 08 (validar na borda, com mensagens claras para o usuário).

## Resumo do módulo

- DOM = representação em objetos da página HTML, acessível via `document`.
- `querySelector`/`querySelectorAll` são a forma moderna e flexível de selecionar elementos.
- `textContent` para texto seguro; `innerHTML` com cuidado (risco de XSS).
- `classList` para controlar aparência via CSS, `addEventListener` para reagir a ações do usuário.
- `preventDefault()` intercepta o comportamento padrão (ex: recarregar a página no submit).
- Event delegation: um listener no pai, checando `evento.target`, é mais eficiente que um listener por filho.
